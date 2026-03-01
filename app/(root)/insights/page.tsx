import * as React from "react";

import { Cards, Hero, Newsletter, Section, Video } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function Insights() {
  const { heroIcons, insights } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        title="insights.hero.title"
        subtitle="insights.hero.subtitle"
        description="insights.hero.description"
      />
      <Section
        namespace={SectionNamespace.FeaturedInsights}
        title={{ text: "insights.featured.section.title" }}
      >
        <Cards
          appearance={CardsAppearance.Article}
          cards={insights.featuredItems}
          className={SectionNamespace.FeaturedInsights}
        />
      </Section>
      <Section
        namespace={SectionNamespace.InsightsVideo}
        title={{ text: "insights.video.section.title" }}
        description={{ text: "insights.video.section.description" }}
      >
        <Video
          placeholderAltKey="insights.video.image-alt"
          placeholderBadgeKey="insights.video.badge"
        />
      </Section>
      <Section
        namespace={SectionNamespace.InsightsSocial}
        title={{ text: "insights.social.title" }}
        description={{ text: "insights.social.description" }}
      >
        <Cards
          appearance={CardsAppearance.TopAccent}
          cards={insights.socials.map((item) => ({
            ...item,
            type: "link" as const,
          }))}
          className={SectionNamespace.InsightsSocial}
        />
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
