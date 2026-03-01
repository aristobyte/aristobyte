import * as React from "react";

import { Hero, HomeCommunity, Section, Cards } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function Contact() {
  const { heroIcons, contact } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        title="contact.hero.title"
        subtitle="contact.hero.subtitle"
        description="contact.hero.description"
        linkText="contact.hero.links"
        links={contact.hero.links}
      />
      <Section
        namespace={SectionNamespace.Contact}
        title={{ text: "contact.hero.title" }}
        description={{ text: "contact.hero.description" }}
      >
        <HomeCommunity />
      </Section>
      <Section
        namespace={SectionNamespace.Contact}
        title={{ text: "contact.title" }}
        description={{ text: "contact.description" }}
      >
        <Cards
          appearance={CardsAppearance.Contact}
          cards={contact.cards}
          className={SectionNamespace.Contact}
        />
      </Section>
    </>
  );
}
