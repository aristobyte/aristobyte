"use client";

import * as React from "react";
import { useTranslate } from "@/context";
import { SmartLink } from "@/components/ui/SmartLink";
import { Config, Icons } from "@/config";

import "./HomeCommunity.scss";

export const HomeCommunity = () => {
  const { t } = useTranslate();

  return (
    <div className="home-community__links">
      {Config.home.community.links.map(({ id, href, iconName, labelKey }) => (
        <SmartLink key={id} href={href} className="home-community__card">
          <span className="home-community__icon">
            {Icons[iconName as keyof typeof Icons]?.({ size: 22 }) ?? null}
          </span>
          <span className="home-community__label">{t(labelKey)}</span>
        </SmartLink>
      ))}
    </div>
  );
};
