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
        title="apps.products.pages.aristobyte-ui-cli.hero.title"
        subtitle="apps.products.pages.aristobyte-ui-cli.hero.subtitle"
        description="apps.products.pages.aristobyte-ui-cli.hero.description"
      />
      <Section
        namespace={SectionNamespace.ProductDetails}
        title={{ text: details.titleKey }}
        description={{ text: details.descriptionKey }}
        links={details.links}
        icons={details.icons}
      >
        <Terminal id={Terminals.AristoByteUICLI} />
        <Cards appearance={CardsAppearance.Solid} cards={details.features} />
      </Section>
    </>
  );
}
