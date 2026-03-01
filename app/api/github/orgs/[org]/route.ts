import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const revalidate = 60 * 60;

const GITHUB_API = "https://api.github.com";
const CACHE_REVALIDATE_SECONDS = 15 * 60;

type GithubOrgType = {
  login: string;
  html_url: string;
  type: string;
  public_repos: number;
  followers: number;
  following: number;
  public_gists: number;
  description: string | null;
  blog: string | null;
  location: string | null;
  created_at: string;
  updated_at: string;
};

type GithubStatsType = {
  login: string;
  githubUrl: string;
  type: string;
  description: string | null;
  blog: string | null;
  location: string | null;
  createdAt: string;
  updatedAt: string;
  publicRepos: number;
  people: number;
  following: number;
  publicGists: number;
};

const getHeaders = (token?: string) => {
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "AristoByte-Insights",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const fetchGitHub = async (path: string) => {
  const token = process.env.GITHUB_TOKEN_ORG_STATS?.trim();

  const makeRequest = async (authToken?: string) =>
    fetch(`${GITHUB_API}${path}`, {
      headers: getHeaders(authToken),
      next: { revalidate: CACHE_REVALIDATE_SECONDS },
    });

  let response = await makeRequest(token);

  // Fallback to unauthenticated request in case token is invalid or restricted.
  if (
    token &&
    (response.status === 401 || response.status === 403 || response.status === 404)
  ) {
    response = await makeRequest();
  }

  if (!response.ok) {
    throw new Error(
      `GitHub request failed: ${path} (${response.status} ${response.statusText})`,
    );
  }

  return response;
};

const fetchOrg = async (org: string) => {
  const response = await fetchGitHub(`/orgs/${org}`);
  return (await response.json()) as GithubOrgType;
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ org: string }> },
) {
  try {
    const { org } = await context.params;
    if (!org?.trim()) {
      return NextResponse.json(
        { ok: false, message: "Invalid org parameter" },
        { status: 400 },
      );
    }

    const githubOrg = await fetchOrg(org);
    const stats: GithubStatsType = {
      login: githubOrg.login,
      githubUrl: githubOrg.html_url,
      type: githubOrg.type,
      description: githubOrg.description,
      blog: githubOrg.blog,
      location: githubOrg.location,
      createdAt: githubOrg.created_at,
      updatedAt: githubOrg.updated_at,
      publicRepos: githubOrg.public_repos,
      people: githubOrg.followers,
      following: githubOrg.following ?? 0,
      publicGists: githubOrg.public_gists ?? 0,
    };

    return NextResponse.json({
      ok: true,
      stats,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to fetch GitHub organisation stats." },
      { status: 502 },
    );
  }
}
