"use client";

import * as React from "react";

import { useTranslate } from "@/context";
import { SmartLink } from "@/components/ui/SmartLink";
import { Icons } from "@/config";

import "./TopAccentCard.scss";

export type TopAccentCardItemType = {
  id: string;
  type?: "standard" | "link";
  href?: string;
  iconName?: string;
  labelKey?: string;
  titleKey?: string;
  descriptionKey?: string;
};

export type TopAccentCardPropsType = {
  card: TopAccentCardItemType;
};

const TopAccentCardContent = ({ card }: TopAccentCardPropsType) => {
  const { t } = useTranslate();
  const title = card.titleKey ?? card.labelKey;

  return (
    <>
      {card.iconName && (
        <span className="top-accent-card__icon">
          {Icons[card.iconName as keyof typeof Icons]?.({ size: 22 }) ?? null}
        </span>
      )}
      {title && <h3 className="top-accent-card__title">{t(title)}</h3>}
      {card.descriptionKey && (
        <p className="top-accent-card__description">{t(card.descriptionKey)}</p>
      )}
    </>
  );
};

export const TopAccentCard = ({ card }: TopAccentCardPropsType) => {
  const cardType = card.type ?? "standard";

  if (cardType === "link" && card.href) {
    return (
      <li>
        <SmartLink href={card.href} className="top-accent-card top-accent-card--link">
          <TopAccentCardContent card={card} />
        </SmartLink>
      </li>
    );
  }

  return (
    <li className="top-accent-card">
      <TopAccentCardContent card={card} />
    </li>
  );
};
