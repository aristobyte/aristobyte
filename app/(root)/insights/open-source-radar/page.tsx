import * as React from "react";

import {
  Hero,
  HomeCommunity,
  Newsletter,
  OpenSourceRadar,
  Section,
} from "@/components";
import { SectionNamespace, useConfig } from "@/config";

export default function OpenSourceRadarPage() {
  const { heroIcons } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        title="insights.open-source-radar.hero.title"
        subtitle="insights.open-source-radar.hero.subtitle"
        description="insights.open-source-radar.hero.description"
      />
      <OpenSourceRadar />

      <Section
        namespace={SectionNamespace.HomeCommunity}
        title={{ text: "home.community.title" }}
        description={{ text: "home.community.description" }}
      >
        <HomeCommunity />
      </Section>

      <Section
        namespace={SectionNamespace.InsightsNewsletter}
        title={{ text: "insights.newsletter.section.title" }}
        description={{ text: "insights.newsletter.section.description" }}
      >
        <Newsletter />
      </Section>
    </>
  );
}
