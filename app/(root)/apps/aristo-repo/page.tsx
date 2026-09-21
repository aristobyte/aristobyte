import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function AristoRepoPage() {
  const { apps } = useConfig();
  const details = apps.pages["aristo-repo"].details;

  return (
    <>
      <Hero
        withGradient
        icons={apps.heroIcons["aristo-repo"]}
        titleKey="apps.products.pages.aristo-repo.hero.title"
        subtitleKey="apps.products.pages.aristo-repo.hero.subtitle"
        descriptionKey="apps.products.pages.aristo-repo.hero.description"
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
