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
        title="community.discussions.hero.title"
        subtitle="community.discussions.hero.subtitle"
        description="community.discussions.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityDiscussions}
        title={{ text: "community.discussions.section.title" }}
        description={{ text: "community.discussions.section.description" }}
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
