import * as React from "react";

import { Cards, Hero, Section, Terminal } from "@/components";
import {
  CardsAppearance,
  SectionNamespace,
  Terminals,
  useConfig,
} from "@/config";

export default function AristoByteUICLIPage() {
  const { apps } = useConfig();
  const details = apps.pages["aristobyte-ui-cli"].details;

  return (
    <>
      <Hero
        withGradient
        icons={apps.heroIcons["aristobyte-ui-cli"]}
        titleKey="apps.products.pages.aristobyte-ui-cli.hero.title"
        subtitleKey="apps.products.pages.aristobyte-ui-cli.hero.subtitle"
        descriptionKey="apps.products.pages.aristobyte-ui-cli.hero.description"
      />
      <Section
        namespace={SectionNamespace.ProductDetails}
        title={{ textKey: details.titleKey }}
        description={{ textKey: details.descriptionKey }}
        links={details.links}
        icons={details.icons}
      >
        <Terminal id={Terminals.AristoByteUICLI} />
        <Cards appearance={CardsAppearance.Solid} cards={details.features} />
      </Section>
    </>
  );
}
