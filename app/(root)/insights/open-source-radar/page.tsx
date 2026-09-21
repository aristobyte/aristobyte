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
        titleKey="insights.open-source-radar.hero.title"
        subtitleKey="insights.open-source-radar.hero.subtitle"
        descriptionKey="insights.open-source-radar.hero.description"
      />
      <OpenSourceRadar />

      <Section
        namespace={SectionNamespace.HomeCommunity}
        title={{ textKey: "home.community.title" }}
        description={{ textKey: "home.community.description" }}
      >
        <HomeCommunity />
      </Section>

      <Section
        namespace={SectionNamespace.InsightsNewsletter}
        title={{ textKey: "insights.newsletter.section.title" }}
        description={{ textKey: "insights.newsletter.section.description" }}
      >
        <Newsletter />
      </Section>
    </>
  );
}
