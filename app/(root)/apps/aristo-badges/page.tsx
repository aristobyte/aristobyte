import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function AristoBadgesPage() {
  const { apps } = useConfig();
  const details = apps.pages["aristo-badges"].details;

  return (
    <>
      <Hero
        withGradient
        icons={apps.heroIcons["aristo-badges"]}
        titleKey="apps.products.pages.aristo-badges.hero.title"
        subtitleKey="apps.products.pages.aristo-badges.hero.subtitle"
        descriptionKey="apps.products.pages.aristo-badges.hero.description"
      />
      <Section
        namespace={SectionNamespace.ProductDetails}
        title={{ textKey: details.titleKey }}
        description={{ textKey: details.descriptionKey }}
        links={details.links}
      >
        <Cards appearance={CardsAppearance.Solid} cards={details.features} />
      </Section>
    </>
  );
}
