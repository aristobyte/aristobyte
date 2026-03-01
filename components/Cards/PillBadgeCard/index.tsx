"use client";

import * as React from "react";

import { useTranslate } from "@/context";
import { Icons } from "@/config";
import { SmartLink } from "@/components/ui/SmartLink";

import "./PillBadgeCard.scss";

export type PillBadgeCardItemType = {
  id: string;
  titleKey: string;
  ownerKey: string;
  descriptionKey: string;
  badgeKey: string;
  iconName: string;
  href?: string;
};

export type PillBadgeCardPropsType = {
  card: PillBadgeCardItemType;
};

type PillBadgeCardContentPropsType = {
  card: PillBadgeCardItemType;
};

const PillBadgeCardContent = ({ card }: PillBadgeCardContentPropsType) => {
  const { t } = useTranslate();

  return (
    <>
      <span className="pill-badge-card__badge">{t(card.badgeKey)}</span>
      <span className="pill-badge-card__icon" aria-hidden>
        {Icons[card.iconName as keyof typeof Icons]?.({ size: 32 }) ?? null}
      </span>
      <h3 className="pill-badge-card__title">{t(card.titleKey)}</h3>
      <p className="pill-badge-card__owner">{t(card.ownerKey)}</p>
      <p className="pill-badge-card__description">{t(card.descriptionKey)}</p>
    </>
  );
};

export const PillBadgeCard = ({ card }: PillBadgeCardPropsType) => (
  <li>
    {card.href ? (
      <SmartLink href={card.href} className="pill-badge-card pill-badge-card--link">
        <PillBadgeCardContent card={card} />
      </SmartLink>
    ) : (
      <article className="pill-badge-card">
        <PillBadgeCardContent card={card} />
      </article>
    )}
  </li>
);
