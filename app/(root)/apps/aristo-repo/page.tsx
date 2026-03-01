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
        title="apps.products.pages.aristo-repo.hero.title"
        subtitle="apps.products.pages.aristo-repo.hero.subtitle"
        description="apps.products.pages.aristo-repo.hero.description"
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
