"use client";

import * as React from "react";

import { CardsAppearance } from "@/config";
import { ArticleCard, type ArticleCardItemType } from "./ArticleCard";
import {
  SnapshotFlowCard,
  type SnapshotFlowCardItemType,
} from "./SnapshotFlowCard";
import {
  EngineeringNamespaceCard,
  type EngineeringNamespaceCardItemType,
} from "./EngineeringNamespaceCard";
import { MetaEntryCard, type MetaEntryCardItemType } from "./MetaEntryCard";
import { GlassyCard, type GlassyCardItemType } from "./GlassyCard";
import {
  ShowcasePanelCard,
  type ShowcasePanelCardItemType,
} from "./ShowcasePanelCard";
import { SolidCard, type SolidCardItemType } from "./SolidCard";
import { ElevatedCard, type ElevatedCardItemType } from "./ElevatedCard";
import { TopAccentCard, type TopAccentCardItemType } from "./TopAccentCard";
import {
  InlineAccentLinkCard,
  type InlineAccentLinkCardItemType,
} from "./InlineAccentLinkCard";
import { PillBadgeCard, type PillBadgeCardItemType } from "./PillBadgeCard";
import { ContactCard, type ContactCardItemType } from "./ContactCard";
import { InfoActionCard, type InfoActionCardItemType } from "./InfoActionCard";
import "./Cards.scss";

type CardsCommonPropsType = {
  className?: string;
};

type ArticleCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.Article;
  cards: ArticleCardItemType[];
};

type SnapshotFlowCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.SnapshotFlow;
  cards: SnapshotFlowCardItemType[];
};

type EngineeringNamespaceCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.EngineeringNamespace;
  cards: EngineeringNamespaceCardItemType[];
};

type MetaEntryCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.MetaEntry;
  cards: MetaEntryCardItemType[];
};

type GlassyCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.Glassy;
  cards: GlassyCardItemType[];
};

type ShowcasePanelCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.ShowcasePanel;
  cards: ShowcasePanelCardItemType[];
};

type SolidCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.Solid;
  cards: SolidCardItemType[];
};

type ElevatedCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.Elevated;
  cards: ElevatedCardItemType[];
};

type TopAccentCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.TopAccent;
  cards: TopAccentCardItemType[];
};

type InlineAccentLinkCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.InlineAccentLink;
  cards: InlineAccentLinkCardItemType[];
};

type PillBadgeCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.PillBadge;
  cards: PillBadgeCardItemType[];
};

type ContactCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.Contact;
  cards: ContactCardItemType[];
};

type CommunityFeatureGridCardsPropsType = CardsCommonPropsType & {
  appearance: CardsAppearance.InfoActionCard;
  cards: InfoActionCardItemType[];
};

export type CardsPropsType =
  | ArticleCardsPropsType
  | SnapshotFlowCardsPropsType
  | EngineeringNamespaceCardsPropsType
  | MetaEntryCardsPropsType
  | GlassyCardsPropsType
  | ShowcasePanelCardsPropsType
  | SolidCardsPropsType
  | ElevatedCardsPropsType
  | TopAccentCardsPropsType
  | InlineAccentLinkCardsPropsType
  | PillBadgeCardsPropsType
  | ContactCardsPropsType
  | CommunityFeatureGridCardsPropsType;

type CardCommonPropsType = {
  className?: string;
};

type ArticleCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.Article;
  card: ArticleCardItemType;
};

type SnapshotFlowCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.SnapshotFlow;
  card: SnapshotFlowCardItemType;
};

type EngineeringNamespaceCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.EngineeringNamespace;
  card: EngineeringNamespaceCardItemType;
};

type MetaEntryCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.MetaEntry;
  card: MetaEntryCardItemType;
};

type GlassyCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.Glassy;
  card: GlassyCardItemType;
};

type ShowcasePanelCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.ShowcasePanel;
  card: ShowcasePanelCardItemType;
};

type SolidCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.Solid;
  card: SolidCardItemType;
};

type ElevatedCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.Elevated;
  card: ElevatedCardItemType;
};

type TopAccentCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.TopAccent;
  card: TopAccentCardItemType;
};

type InlineAccentLinkCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.InlineAccentLink;
  card: InlineAccentLinkCardItemType;
};

type PillBadgeCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.PillBadge;
  card: PillBadgeCardItemType;
};

type ContactCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.Contact;
  card: ContactCardItemType;
};

type InfoActionCardPropsType = CardCommonPropsType & {
  appearance: CardsAppearance.InfoActionCard;
  card: InfoActionCardItemType;
};

export type CardPropsType =
  | ArticleCardPropsType
  | SnapshotFlowCardPropsType
  | EngineeringNamespaceCardPropsType
  | MetaEntryCardPropsType
  | GlassyCardPropsType
  | ShowcasePanelCardPropsType
  | SolidCardPropsType
  | ElevatedCardPropsType
  | TopAccentCardPropsType
  | InlineAccentLinkCardPropsType
  | PillBadgeCardPropsType
  | ContactCardPropsType
  | InfoActionCardPropsType;

const renderCard = (
  appearance: CardsPropsType["appearance"],
  card: CardsPropsType["cards"][0],
) => {
  switch (appearance) {
    case CardsAppearance.Article:
      return <ArticleCard key={card.id} card={card as ArticleCardItemType} />;
    case CardsAppearance.SnapshotFlow:
      return (
        <SnapshotFlowCard key={card.id} card={card as SnapshotFlowCardItemType} />
      );

    case CardsAppearance.EngineeringNamespace:
      return (
        <EngineeringNamespaceCard
          key={card.id}
          card={card as EngineeringNamespaceCardItemType}
        />
      );
    case CardsAppearance.MetaEntry:
      return (
        <MetaEntryCard key={card.id} card={card as MetaEntryCardItemType} />
      );
    case CardsAppearance.Glassy:
      return <GlassyCard key={card.id} card={card as GlassyCardItemType} />;
    case CardsAppearance.ShowcasePanel:
      return (
        <ShowcasePanelCard
          key={card.id}
          card={card as ShowcasePanelCardItemType}
        />
      );
    case CardsAppearance.Solid:
      return <SolidCard key={card.id} card={card as SolidCardItemType} />;
    case CardsAppearance.Elevated:
      return <ElevatedCard key={card.id} card={card as ElevatedCardItemType} />;
    case CardsAppearance.TopAccent:
      return (
        <TopAccentCard key={card.id} card={card as TopAccentCardItemType} />
      );
    case CardsAppearance.InlineAccentLink:
      return (
        <InlineAccentLinkCard
          key={card.id}
          card={card as InlineAccentLinkCardItemType}
        />
      );
    case CardsAppearance.PillBadge:
      return (
        <PillBadgeCard key={card.id} card={card as PillBadgeCardItemType} />
      );
    case CardsAppearance.Contact:
      return <ContactCard key={card.id} card={card as ContactCardItemType} />;
    case CardsAppearance.InfoActionCard:
      return (
        <InfoActionCard key={card.id} card={card as InfoActionCardItemType} />
      );
    default:
      return null;
  }
};

export const Card = ({ appearance, card }: CardPropsType) =>
  renderCard(appearance, card);

export const Cards = ({ appearance, cards, className }: CardsPropsType) => (
  <ul
    className={["cards", `cards--${appearance}`, className]
      .filter(Boolean)
      .join(" ")}
  >
    {cards.map((card) => renderCard(appearance, card))}
  </ul>
);
