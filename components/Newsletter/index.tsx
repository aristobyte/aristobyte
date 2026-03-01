"use client";

import * as React from "react";
import { useTranslate } from "@/context";

import "./Newsletter.scss";

export const Newsletter = () => {
  const { t } = useTranslate();
  const [email, setEmail] = React.useState("");
  const [releaseNotes, setReleaseNotes] = React.useState(true);
  const [majorPosts, setMajorPosts] = React.useState(true);
  const [consent, setConsent] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<"idle" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const newsletterStatus = params.get("newsletter");
    if (newsletterStatus === "unsubscribed") {
      setStatus("success");
      setMessage(t("insights.newsletter.messages.unsubscribed"));
      return;
    }

    if (newsletterStatus === "already_unsubscribed") {
      setStatus("success");
      setMessage(t("insights.newsletter.messages.already-unsubscribed"));
      return;
    }

    if (newsletterStatus === "error") {
      setStatus("error");
      setMessage(t("insights.newsletter.messages.invalid-unsubscribe"));
    }
  }, [t]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setStatus("idle");
    setMessage("");

    try {
      const response = await fetch("/api/insights/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          consent,
          source: "insights-newsletter",
          topics: {
            releaseNotes,
            majorPosts,
          },
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        code?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(
          data.message ?? t("insights.newsletter.messages.subscription-failed"),
        );
        return;
      }

      setStatus("success");
      setMessage(
        data.message ?? t("insights.newsletter.messages.subscribed-success"),
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(
        t("insights.newsletter.messages.subscription-failed-try-again"),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="newsletter">
      <h2 className="newsletter__title">
        {t("insights.newsletter.form.title")}
      </h2>
      <p className="newsletter__description">
        {t("insights.newsletter.form.description")}
      </p>

      <form className="newsletter__form" onSubmit={onSubmit}>
        <label htmlFor="newsletter-email" className="newsletter__label">
          {t("insights.newsletter.form.email-label")}
        </label>
        <input
          id="newsletter-email"
          type="email"
          className="newsletter__input"
          placeholder={t("insights.newsletter.form.email-placeholder")}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSubmitting}
          required
        />

        <div className="newsletter__checks">
          <label className="newsletter__check-option">
            <input
              className="newsletter__check-input"
              type="checkbox"
              checked={releaseNotes}
              onChange={(event) => setReleaseNotes(event.target.checked)}
              disabled={isSubmitting}
            />
            <span className="newsletter__check-box" aria-hidden="true" />
            <span className="newsletter__check-text">
              {t("insights.newsletter.form.release-notes")}
            </span>
          </label>
          <label className="newsletter__check-option">
            <input
              className="newsletter__check-input"
              type="checkbox"
              checked={majorPosts}
              onChange={(event) => setMajorPosts(event.target.checked)}
              disabled={isSubmitting}
            />
            <span className="newsletter__check-box" aria-hidden="true" />
            <span className="newsletter__check-text">
              {t("insights.newsletter.form.major-posts")}
            </span>
          </label>
        </div>

        <label className="newsletter__consent newsletter__check-option">
          <input
            className="newsletter__check-input"
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            disabled={isSubmitting}
          />
          <span className="newsletter__check-box" aria-hidden="true" />
          <span className="newsletter__check-text">
            {t("insights.newsletter.form.consent")}
          </span>
        </label>

        <button
          type="submit"
          className="newsletter__button"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? t("insights.newsletter.form.subscribing")
            : t("insights.newsletter.form.subscribe")}
        </button>
      </form>

      {status === "success" && <p className="newsletter__success">{message}</p>}
      {status === "error" && <p className="newsletter__error">{message}</p>}
    </div>
  );
};
