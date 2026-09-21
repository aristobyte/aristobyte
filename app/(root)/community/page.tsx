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
        titleKey="community.hero.title"
        subtitleKey="community.hero.subtitle"
        descriptionKey="community.hero.description"
        linkTextKey="community.hero.links"
        links={community.hero.links}
      />
      <Section
        namespace={SectionNamespace.CommunityOverview}
        title={{ textKey: "community.overview.section.title" }}
        description={{ textKey: "community.overview.section.description" }}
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
