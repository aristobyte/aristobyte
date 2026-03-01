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
        title="community.contribute.hero.title"
        subtitle="community.contribute.hero.subtitle"
        description="community.contribute.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityContribute}
        title={{ text: "community.contribute.section.title" }}
        description={{ text: "community.contribute.section.description" }}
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
