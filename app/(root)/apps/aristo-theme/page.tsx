import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function AristoThemePage() {
  const { apps } = useConfig();
  const details = apps.pages["aristo-theme"].details;

  return (
    <>
      <Hero
        withGradient
        icons={apps.heroIcons["aristo-theme"]}
        titleKey="apps.products.pages.aristo-theme.hero.title"
        subtitleKey="apps.products.pages.aristo-theme.hero.subtitle"
        descriptionKey="apps.products.pages.aristo-theme.hero.description"
      />
      <Section
        icons={details.icons}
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
