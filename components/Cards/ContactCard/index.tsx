"use client";

import * as React from "react";

import { SmartLink } from "@/components/ui/SmartLink";
import { useTranslate } from "@/context";

import "./ContactCard.scss";

export type ContactCardItemType = {
  id: string;
  href: string;
  titleKey: string;
  valueKey: string;
  descriptionKey: string;
  actionKey: string;
};

export type ContactCardPropsType = {
  card: ContactCardItemType;
};

export const ContactCard = ({ card }: ContactCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className="contact-card">
      <div className="contact-card__content">
        <h3 className="contact-card__title">{t(card.titleKey)}</h3>
        <p className="contact-card__value">{t(card.valueKey)}</p>
        <p className="contact-card__description">{t(card.descriptionKey)}</p>
      </div>
      <SmartLink className="contact-card__link" href={card.href}>
        <span>{t(card.actionKey)}</span>
      </SmartLink>
    </li>
  );
};
