"use client";

import * as React from "react";
import { useTranslate } from "@/context";
import { SmartLink } from "@/components/ui";

import "./HomeCTA.scss";

export const HomeCTA = () => {
  const { t } = useTranslate();

  return (
    <div className="home-cta">
      <div className="home-cta__content">
        <h2 className="home-cta__title">{t("home.cta.title")}</h2>
        <p className="home-cta__description">{t("home.cta.description")}</p>
      </div>
      <div className="home-cta__actions">
        <SmartLink href="/contact" className="home-cta__button">
          <span>{t("home.cta.primary")}</span>
        </SmartLink>
        <SmartLink
          href="/apps"
          className="home-cta__button home-cta__button--ghost"
        >
          <span>{t("home.cta.secondary")}</span>
        </SmartLink>
      </div>
    </div>
  );
};
