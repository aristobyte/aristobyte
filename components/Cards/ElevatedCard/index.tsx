"use client";

import * as React from "react";
import { Icons } from "@/config";
import { useTranslate } from "@/context";

import "./ElevatedCard.scss";

export type ElevatedCardItemType = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon?: string;
};

export type ElevatedCardPropsType = {
  card: ElevatedCardItemType;
};

export const ElevatedCard = ({ card }: ElevatedCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className="elevated-card">
      {card.icon && (
        <span className="elevated-card__icon">
          {Icons[card.icon as keyof typeof Icons]({})}
        </span>
      )}
      <h3 className="elevated-card__title">{t(card.titleKey)}</h3>
      <p className="elevated-card__description">{t(card.descriptionKey)}</p>
    </li>
  );
};
