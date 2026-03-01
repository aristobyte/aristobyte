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
        title="apps.products.pages.aristo-theme.hero.title"
        subtitle="apps.products.pages.aristo-theme.hero.subtitle"
        description="apps.products.pages.aristo-theme.hero.description"
      />
      <Section
        icons={details.icons}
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
