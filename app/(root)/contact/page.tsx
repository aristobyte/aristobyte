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
        titleKey="contact.hero.title"
        subtitleKey="contact.hero.subtitle"
        descriptionKey="contact.hero.description"
        linkTextKey="contact.hero.links"
        links={contact.hero.links}
      />
      <Section
        namespace={SectionNamespace.Contact}
        title={{ textKey: "contact.hero.title" }}
        description={{ textKey: "contact.hero.description" }}
      >
        <HomeCommunity />
      </Section>
      <Section
        namespace={SectionNamespace.Contact}
        title={{ textKey: "contact.title" }}
        description={{ textKey: "contact.description" }}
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
