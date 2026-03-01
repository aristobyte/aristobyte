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
        title="community.showcase.hero.title"
        subtitle="community.showcase.hero.subtitle"
        description="community.showcase.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityShowcase}
        title={{ text: "community.showcase.section.title" }}
        description={{ text: "community.showcase.section.description" }}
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
