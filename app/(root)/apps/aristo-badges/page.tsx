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
        title="apps.products.pages.aristo-badges.hero.title"
        subtitle="apps.products.pages.aristo-badges.hero.subtitle"
        description="apps.products.pages.aristo-badges.hero.description"
      />
      <Section
        namespace={SectionNamespace.ProductDetails}
        title={{ text: details.titleKey }}
        description={{ text: details.descriptionKey }}
        links={details.links}
      >
        <Cards appearance={CardsAppearance.Solid} cards={details.features} />
      </Section>
    </>
  );
}
