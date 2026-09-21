import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function CommunityContributePage() {
  const { heroIcons, community } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        titleKey="community.contribute.hero.title"
        subtitleKey="community.contribute.hero.subtitle"
        descriptionKey="community.contribute.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityContribute}
        title={{ textKey: "community.contribute.section.title" }}
        description={{ textKey: "community.contribute.section.description" }}
      >
        <Cards
          appearance={CardsAppearance.InfoActionCard}
          cards={community.contribute}
          className={SectionNamespace.CommunityContribute}
        />
      </Section>
    </>
  );
}
