"use client";

import Image from "next/image";
import * as React from "react";

import { useModal, useTranslate, type ModalEventPayloadMapType } from "@/context";
import { ModalEvents } from "@/config";

import "./ShowcasePanelCard.scss";

export type ShowcasePanelCardItemType = {
  id: string;
  status: "live" | "beta" | "building";
  statusKey: string;
  titleKey: string;
  authorKey: string;
  descriptionKey: string;
  imageSrc: string;
  modalEvent: ModalEvents.AppsProductDetails;
  modalPayload: ModalEventPayloadMapType[ModalEvents.AppsProductDetails];
};

export type ShowcasePanelCardPropsType = {
  card: ShowcasePanelCardItemType;
};

export const ShowcasePanelCard = ({ card }: ShowcasePanelCardPropsType) => {
  const { t } = useTranslate();
  const { open } = useModal();

  return (
    <li>
      <button
        className="showcase-panel-card"
        type="button"
        onClick={() => open(card.modalEvent, card.modalPayload)}
      >
        <span
          className={`showcase-panel-card__status showcase-panel-card__status--${card.status}`}
        >
          {t(card.statusKey)}
        </span>

        <span className="showcase-panel-card__logo-wrap" aria-hidden="true">
          <Image
            className="showcase-panel-card__logo"
            src={card.imageSrc}
            alt=""
            width={56}
            height={56}
          />
        </span>

        <h3 className="showcase-panel-card__title">{t(card.titleKey)}</h3>
        <p className="showcase-panel-card__author">{t(card.authorKey)}</p>
        <p className="showcase-panel-card__description">{t(card.descriptionKey)}</p>
      </button>
    </li>
  );
};
