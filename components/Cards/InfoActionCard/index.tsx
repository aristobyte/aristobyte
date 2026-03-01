"use client";

import * as React from "react";

import { SmartLink } from "@/components/ui/SmartLink";
import { useTranslate } from "@/context";

import "./InfoActionCard.scss";

export type InfoActionCardItemType = {
  id: string;
  href: string;
  titleKey: string;
  descriptionKey: string;
  actionKey: string;
};

export type InfoActionCardPropsType = {
  card: InfoActionCardItemType;
};

export const InfoActionCard = ({
  card,
}: InfoActionCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li>
      <SmartLink href={card.href} className="info-action-card">
        <h3>{t(card.titleKey)}</h3>
        <p>{t(card.descriptionKey)}</p>
        <span>{t(card.actionKey)}</span>
      </SmartLink>
    </li>
  );
};
