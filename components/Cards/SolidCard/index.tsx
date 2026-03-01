"use client";

import * as React from "react";

import { useTranslate } from "@/context";

import "./SolidCard.scss";

export type SolidCardItemType = {
  id: string;
  titleKey: string;
  descriptionKey: string;
};

export type SolidCardPropsType = {
  card: SolidCardItemType;
};

export const SolidCard = ({ card }: SolidCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className="solid-card">
      <h3 className="solid-card__title">{t(card.titleKey)}</h3>
      <p className="solid-card__description">{t(card.descriptionKey)}</p>
    </li>
  );
};
