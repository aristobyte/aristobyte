import * as React from "react";
import {
  Hero,
  HomeServices,
  HomeProcess,
  HomeStack,
  HomeCTA,
  HomeCommunity,
  Section,
  Cards,
} from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function Home() {
  const { heroIcons, home } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        titleKey="home.hero.title"
        subtitleKey="home.hero.subtitle"
        descriptionKey="home.hero.description"
        linkTextKey="home.hero.links"
        links={home.hero.links}
      />
      <Section
        namespace={SectionNamespace.Features}
        title={{ textKey: "home.features.title" }}
        description={{ textKey: "home.features.description" }}
      >
        <Cards
          className={SectionNamespace.Features}
          appearance={CardsAppearance.Elevated}
          cards={home.features.cards}
        />
      </Section>
      <Section
        namespace={SectionNamespace.HomeServices}
        title={{ textKey: "home.services.title" }}
        description={{ textKey: "home.services.description" }}
      >
        <HomeServices />
      </Section>
      <Section
        namespace={SectionNamespace.HomeProcess}
        title={{ textKey: "home.process.title" }}
        description={{ textKey: "home.process.description" }}
      >
        <HomeProcess />
      </Section>
      <Section
        namespace={SectionNamespace.HomeStack}
        title={{ textKey: "home.stack.title" }}
        description={{ textKey: "home.stack.description" }}
      >
        <HomeStack />
      </Section>
      <Section
        namespace={SectionNamespace.HomeCommunity}
        title={{ textKey: "home.community.title" }}
        description={{ textKey: "home.community.description" }}
      >
        <HomeCommunity />
        <HomeCTA />
      </Section>
      <Section
        namespace={SectionNamespace.UIComponentsPreview}
        title={{ textKey: "home.ui-components-preview.title" }}
        description={{ textKey: "home.ui-components-preview.description" }}
        links={home.uiComponentsPreview.links}
      />
    </>
  );
}
