"use client";

import * as React from "react";

import { SmartLink } from "@/components/ui/SmartLink";
import { useTranslate } from "@/context";
import { Icons } from "@/config";

import "./EngineeringNamespaceCard.scss";

export type EngineeringNamespaceLinkType = {
  labelKey: string;
  href: string;
};

export type EngineeringNamespaceCardItemType = {
  id: string;
  githubOrg: string;
  titleKey: string;
  descriptionKey: string;
  href: string;
  links: EngineeringNamespaceLinkType[];
};

export type EngineeringNamespaceCardPropsType = {
  card: EngineeringNamespaceCardItemType;
};

export const EngineeringNamespaceCard = ({
  card,
}: EngineeringNamespaceCardPropsType) => {
  const { t } = useTranslate();
  const [stats, setStats] = React.useState<{
    login: string;
    githubUrl: string;
    type: string;
    description: string | null;
    location: string | null;
    createdAt: string;
    updatedAt: string;
    publicRepos: number;
    people: number;
    following: number;
    publicGists: number;
  } | null>(null);
  const [statsError, setStatsError] = React.useState(false);

  const formatMetric = (value: number | null | undefined) =>
    typeof value === "number" ? value.toLocaleString() : "—";

  const formatDate = (value: string | null | undefined) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString();
  };

  const getLinkIconName = (href: string) => {
    const normalizedHref = href.toLowerCase();

    if (normalizedHref.includes("github.com")) {
      return "GithubBrand";
    }

    if (normalizedHref.includes("npmjs.com")) {
      return "NpmBrand";
    }

    if (normalizedHref.includes("packages")) {
      return "PackageVariantClosed";
    }

    return "OpenInNew";
  };

  React.useEffect(() => {
    let cancelled = false;
    const cacheKey = `github-org-stats:${card.githubOrg}`;
    const cacheTtlMs = 15 * 60 * 1000;

    const loadStats = async () => {
      try {
        const cachedRaw = window.sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            ts: number;
            stats: {
              login: string;
              githubUrl: string;
              type: string;
              description: string | null;
              location: string | null;
              createdAt: string;
              updatedAt: string;
              publicRepos: number;
              people: number;
              following: number;
              publicGists: number;
            };
          };

          if (
            Date.now() - cached.ts < cacheTtlMs &&
            cached.stats &&
            !cancelled
          ) {
            setStats(cached.stats);
            setStatsError(false);
            return;
          }
        }
      } catch {
        // Ignore cache read errors.
      }

      try {
        const response = await fetch(
          `/api/github/orgs/${encodeURIComponent(card.githubOrg)}`,
        );

        if (!response.ok) {
          if (!cancelled) {
            setStatsError(true);
          }
          return;
        }

        const data = (await response.json()) as {
          ok: boolean;
          stats?: {
            login: string;
            githubUrl: string;
            type: string;
            description: string | null;
            location: string | null;
            createdAt: string;
            updatedAt: string;
            publicRepos: number;
            people: number;
            following: number;
            publicGists: number;
          };
        };

        if (!cancelled && data.ok && data.stats) {
          setStats(data.stats);
          setStatsError(false);
          try {
            window.sessionStorage.setItem(
              cacheKey,
              JSON.stringify({ ts: Date.now(), stats: data.stats }),
            );
          } catch {
            // Ignore cache write errors.
          }
          return;
        }

        if (!cancelled) {
          setStatsError(true);
        }
      } catch {
        if (!cancelled) {
          setStatsError(true);
        }
      }
    };

    loadStats();

    return () => {
      cancelled = true;
    };
  }, [card.githubOrg]);

  return (
    <li className="engineering-namespace-card">
      <div className="engineering-namespace-card__top">
        <h3>{t(card.titleKey)}</h3>
        <SmartLink
          href={stats?.githubUrl || card.href}
          className="engineering-namespace-card__top-link"
        >
          {Icons.OpenInNew({ size: 14, color: "#E7EBF3" })}
          {t("insights.engineering-notes.actions.open")}
        </SmartLink>
      </div>
      <p>{stats?.description || t(card.descriptionKey)}</p>
      <div className="engineering-namespace-card__stats">
        {stats ? (
          <>
            <span className="engineering-namespace-card__stat">
              <strong>{formatMetric(stats.publicRepos)}</strong>
              <em>{t("insights.engineering-notes.namespaces.stats.repos")}</em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{formatMetric(stats.people)}</strong>
              <em>{t("insights.engineering-notes.namespaces.stats.people")}</em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{formatMetric(stats.following)}</strong>
              <em>
                {t("insights.engineering-notes.namespaces.stats.following")}
              </em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{formatMetric(stats.publicGists)}</strong>
              <em>
                {t("insights.engineering-notes.namespaces.stats.public-gists")}
              </em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{stats.location || "—"}</strong>
              <em>
                {t("insights.engineering-notes.namespaces.stats.location")}
              </em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{formatDate(stats.createdAt)}</strong>
              <em>
                {t("insights.engineering-notes.namespaces.stats.created")}
              </em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{formatDate(stats.updatedAt)}</strong>
              <em>
                {t("insights.engineering-notes.namespaces.stats.updated")}
              </em>
            </span>
            <span className="engineering-namespace-card__stat">
              <strong>{stats.type || "—"}</strong>
              <em>{t("insights.engineering-notes.namespaces.stats.type")}</em>
            </span>
          </>
        ) : (
          <span className="engineering-namespace-card__stats-state">
            {statsError
              ? t("insights.engineering-notes.namespaces.stats.unavailable")
              : t("insights.engineering-notes.namespaces.stats.loading")}
          </span>
        )}
      </div>
      <div className="engineering-namespace-card__links">
        {card.links.map((link) => (
          <SmartLink
            key={`${card.id}-${link.labelKey}`}
            href={link.href}
            className="engineering-namespace-card__link"
          >
            {Icons[getLinkIconName(link.href) as keyof typeof Icons]?.({
              size: 14,
              color: "#E7EBF3",
            }) ?? null}
            {t(link.labelKey)}
          </SmartLink>
        ))}
      </div>
    </li>
  );
};
