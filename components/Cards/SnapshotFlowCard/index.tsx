"use client";

import Image from "next/image";

import { useTranslate } from "@/context";
import { Icons } from "@/config";

import "./SnapshotFlowCard.scss";

export type SnapshotFlowCardItemType = {
  id: string;
  titleKey: string;
  tagKey: string;
  metricKey?: string;
  descriptionKey?: string;
  iconName: string;
  image: string;
  footer: {
    leftTextKey?: string;
    rightTextKey?: string;
    iconName?: string;
  };
  cards?: Array<{
    id: string;
    iconName: string;
    labelKey: string;
    textKey: string;
  }>;
};

export type SnapshotFlowCardPropsType = {
  card: SnapshotFlowCardItemType;
};

export const SnapshotFlowCard = ({ card }: SnapshotFlowCardPropsType) => {
  const { t } = useTranslate();

  return (
    <li className="snapshot-flow-card">
      <header className="snapshot-flow-card__head">
        <div className="snapshot-flow-card__image-wrap" aria-hidden="true">
          <Image
            className="snapshot-flow-card__image"
            src={card.image}
            alt=""
            width={64}
            height={64}
          />
        </div>
        <div className="snapshot-flow-card__meta">
          <span className="snapshot-flow-card__tag">{t(card.tagKey)}</span>
          <h3>{t(card.titleKey)}</h3>
        </div>
      </header>

      {card.metricKey && (
        <label className="snapshot-flow-card__metric">
          {t(card.metricKey)}
        </label>
      )}

      {card.descriptionKey && (
        <p className="snapshot-flow-card__description">
          {t(card.descriptionKey)}
        </p>
      )}

      {card.cards && (
        <div className="snapshot-flow-card__flow">
          {card.cards.map((flowCard) => (
            <p key={`${card.id}-${flowCard.id}`}>
              <strong>
                <span className="snapshot-flow-card__flow-icon">
                  {Icons[flowCard.iconName as keyof typeof Icons]?.({
                    size: 14,
                    color: "#f18f34",
                  }) ?? null}
                </span>
                {t(flowCard.labelKey)}
              </strong>
              {t(flowCard.textKey)}
            </p>
          ))}
        </div>
      )}

      <div className="snapshot-flow-card__foot">
        <span>
          <span className="snapshot-flow-card__foot-icon">
            {Icons[
              (card.footer.iconName ?? card.iconName) as keyof typeof Icons
            ]?.({
              size: 14,
              color: "#f18f34",
            }) ?? null}
          </span>
          {card.footer.leftTextKey && t(card.footer.leftTextKey)}
        </span>
        {card.footer.rightTextKey && <span>{t(card.footer.rightTextKey)}</span>}
      </div>
    </li>
  );
};
