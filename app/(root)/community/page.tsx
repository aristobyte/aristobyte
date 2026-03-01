import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function CommunityOverviewPage() {
  const { heroIcons, community } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        title="community.hero.title"
        subtitle="community.hero.subtitle"
        description="community.hero.description"
        linkText="community.hero.links"
        links={community.hero.links}
      />
      <Section
        namespace={SectionNamespace.CommunityOverview}
        title={{ text: "community.overview.section.title" }}
        description={{ text: "community.overview.section.description" }}
      >
        <Cards
          appearance={CardsAppearance.InfoActionCard}
          cards={community.overview}
          className={SectionNamespace.CommunityOverview}
        />
      </Section>
    </>
  );
}
