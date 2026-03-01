"use client";

import * as React from "react";

import { SmartLink } from "@/components/ui/SmartLink";
import { useTranslate } from "@/context";
import { Icons } from "@/config";

import "./MetaEntryCard.scss";

export type MetaEntryCardItemType = {
  id: string;
  date: string;
  type: string;
  typeLabelKey: string;
  iconName: string;
  titleKey: string;
  descriptionKey: string;
  namespaceKey: string;
  href?: string;
};

export type MetaEntryCardPropsType = {
  card: MetaEntryCardItemType;
};

const iconColorMap: Record<string, string> = {
  release: "#f7c352",
  decision: "#f18f34",
  migration: "#d55237",
  architecture: "#8bb0ff",
  tooling: "#6bdac0",
  security: "#d06fff",
};

export const MetaEntryCard = ({ card }: MetaEntryCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className={`meta-entry-card meta-entry-card--${card.type}`}>
      <div className="meta-entry-card__meta">
        <span className={`meta-entry-card__type meta-entry-card__type--${card.type}`}>
          {Icons[card.iconName as keyof typeof Icons]?.({
            size: 14,
            color: iconColorMap[card.type] ?? "#f18f34",
          }) ?? null}
          {t(card.typeLabelKey)}
        </span>
        <time dateTime={card.date}>{card.date}</time>
      </div>
      <h4 className="meta-entry-card__title">{t(card.titleKey)}</h4>
      <p className="meta-entry-card__description">{t(card.descriptionKey)}</p>
      <div className="meta-entry-card__footer">
        <span>{t(card.namespaceKey)}</span>
        {card.href ? (
          <SmartLink href={card.href}>
            {t("insights.engineering-notes.actions.source")}
          </SmartLink>
        ) : null}
      </div>
    </li>
  );
};
