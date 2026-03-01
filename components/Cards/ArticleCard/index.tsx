"use client";

import * as React from "react";

import { useTranslate } from "@/context";

import "./ArticleCard.scss";

export type ArticleCardItemType = {
  id: string;
  topicKey: string;
  titleKey: string;
  metaKey: string;
};

export type ArticleCardPropsType = {
  card: ArticleCardItemType;
};

export const ArticleCard = ({ card }: ArticleCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className="article-card">
      <span className="article-card__topic">{t(card.topicKey)}</span>
      <h4 className="article-card__title">{t(card.titleKey)}</h4>
      <p className="article-card__meta">{t(card.metaKey)}</p>
    </li>
  );
};
