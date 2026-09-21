import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function CommunityShowcasePage() {
  const { heroIcons, community } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        titleKey="community.showcase.hero.title"
        subtitleKey="community.showcase.hero.subtitle"
        descriptionKey="community.showcase.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityShowcase}
        title={{ textKey: "community.showcase.section.title" }}
        description={{ textKey: "community.showcase.section.description" }}
      >
        <Cards
          appearance={CardsAppearance.InfoActionCard}
          cards={community.showcase}
          className={SectionNamespace.CommunityShowcase}
        />
      </Section>
    </>
  );
}
