"use client";

import * as React from "react";

import { useTranslate } from "@/context";
import { SmartLink } from "@/components/ui/SmartLink";
import { Icons } from "@/config";

import "./InlineAccentLinkCard.scss";

export type InlineAccentLinkCardItemType = {
  id: string;
  href: string;
  iconName: string;
  labelKey: string;
};

export type InlineAccentLinkCardPropsType = {
  card: InlineAccentLinkCardItemType;
};

export const InlineAccentLinkCard = ({ card }: InlineAccentLinkCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li>
      <SmartLink href={card.href} className="inline-accent-link-card">
        <span className="inline-accent-link-card__icon">
          {Icons[card.iconName as keyof typeof Icons]?.({ size: 22 }) ?? null}
        </span>
        <span className="inline-accent-link-card__label">{t(card.labelKey)}</span>
      </SmartLink>
    </li>
  );
};
