import * as React from "react";

import { Cards, Hero, Section } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function CommunityResourcesPage() {
  const { heroIcons, community } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        title="community.resources-hub.hero.title"
        subtitle="community.resources-hub.hero.subtitle"
        description="community.resources-hub.hero.description"
      />
      <Section
        namespace={SectionNamespace.CommunityResourcesHub}
        title={{ text: "community.resources-hub.section.title" }}
        description={{ text: "community.resources-hub.section.description" }}
      >
        <Cards
          appearance={CardsAppearance.InfoActionCard}
          cards={community.resourcesHub}
          className={SectionNamespace.CommunityResourcesHub}
        />
      </Section>
    </>
  );
}
