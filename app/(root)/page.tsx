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
        title="home.hero.title"
        subtitle="home.hero.subtitle"
        description="home.hero.description"
        linkText="home.hero.links"
        links={home.hero.links}
      />
      <Section
        namespace={SectionNamespace.Features}
        title={{ text: "home.features.title" }}
        description={{ text: "home.features.description" }}
      >
        <Cards
          className={SectionNamespace.Features}
          appearance={CardsAppearance.Elevated}
          cards={home.features.cards}
        />
      </Section>
      <Section
        namespace={SectionNamespace.HomeServices}
        title={{ text: "home.services.title" }}
        description={{ text: "home.services.description" }}
      >
        <HomeServices />
      </Section>
      <Section
        namespace={SectionNamespace.HomeProcess}
        title={{ text: "home.process.title" }}
        description={{ text: "home.process.description" }}
      >
        <HomeProcess />
      </Section>
      <Section
        namespace={SectionNamespace.HomeStack}
        title={{ text: "home.stack.title" }}
        description={{ text: "home.stack.description" }}
      >
        <HomeStack />
      </Section>
      <Section
        namespace={SectionNamespace.HomeCommunity}
        title={{ text: "home.community.title" }}
        description={{ text: "home.community.description" }}
      >
        <HomeCommunity />
        <HomeCTA />
      </Section>
      <Section
        namespace={SectionNamespace.UIComponentsPreview}
        title={{ text: "home.ui-components-preview.title" }}
        description={{ text: "home.ui-components-preview.description" }}
        links={home.uiComponentsPreview.links}
      />
    </>
  );
}
