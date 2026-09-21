import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function CommunityDiscussionsPage() {
  const { heroIcons, community } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        titleKey="community.discussions.hero.title"
        subtitleKey="community.discussions.hero.subtitle"
        descriptionKey="community.discussions.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityDiscussions}
        title={{ textKey: "community.discussions.section.title" }}
        description={{ textKey: "community.discussions.section.description" }}
      >
        <Cards
          appearance={CardsAppearance.InfoActionCard}
          cards={community.discussions}
          className={SectionNamespace.CommunityDiscussions}
        />
      </Section>
    </>
  );
}
