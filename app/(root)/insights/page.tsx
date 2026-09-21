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
        titleKey="insights.hero.title"
        subtitleKey="insights.hero.subtitle"
        descriptionKey="insights.hero.description"
      />
      <Section
        namespace={SectionNamespace.FeaturedInsights}
        title={{ textKey: "insights.featured.section.title" }}
      >
        <Cards
          appearance={CardsAppearance.Article}
          cards={insights.featuredItems}
          className={SectionNamespace.FeaturedInsights}
        />
      </Section>
      <Section
        namespace={SectionNamespace.InsightsVideo}
        title={{ textKey: "insights.video.section.title" }}
        description={{ textKey: "insights.video.section.description" }}
      >
        <Video
          placeholderAltKey="insights.video.image-alt"
          placeholderBadgeKey="insights.video.badge"
        />
      </Section>
      <Section
        namespace={SectionNamespace.InsightsSocial}
        title={{ textKey: "insights.social.title" }}
        description={{ textKey: "insights.social.description" }}
      >
        <Cards
          appearance={CardsAppearance.TopAccent}
          cards={insights.socials}
          className={SectionNamespace.InsightsSocial}
        />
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
