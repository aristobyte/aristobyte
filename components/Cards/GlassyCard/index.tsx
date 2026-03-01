"use client";

import * as React from "react";

import { useTranslate } from "@/context";
import { SmartLink } from "@/components/ui/SmartLink";

import "./GlassyCard.scss";

export type GlassyCardItemType = {
  id: string;
  href: string;
  status?: string;
  statusKey?: string;
  titleKey: string;
  descriptionKey: string;
  actionLabelKey: string;
};

export type GlassyCardPropsType = {
  card: GlassyCardItemType;
};

export const GlassyCard = ({ card }: GlassyCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className="glassy-card">
      {card.status && card.statusKey && (
        <span className={`glassy-card__status glassy-card__status--${card.status}`}>
          {t(card.statusKey)}
        </span>
      )}
      <h3 className="glassy-card__title">{t(card.titleKey)}</h3>
      <p className="glassy-card__description">{t(card.descriptionKey)}</p>
      <SmartLink href={card.href} className="glassy-card__action">
        <span>{t(card.actionLabelKey)}</span>
      </SmartLink>
    </li>
  );
};
