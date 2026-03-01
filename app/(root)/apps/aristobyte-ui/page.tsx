import * as React from "react";

import { Hero, Video, Section, Terminal, Cards } from "@/components";
import {
  CardsAppearance,
  SectionNamespace,
  Terminals,
  useConfig,
} from "@/config";

export default function AristoByteUIPage() {
  const { apps, ui } = useConfig();
  const details = apps.pages["aristobyte-ui-cli"].details;

  return (
    <>
      <Hero
        withGradient
        icons={apps.heroIcons["aristobyte-ui"]}
        title="ui.hero.title"
        subtitle="ui.hero.subtitle"
        description="ui.hero.description"
      />
      <Section
        namespace={SectionNamespace.UIOverview}
        title={{ text: "ui.overview.title" }}
        description={{ text: "ui.overview.description" }}
      >
        <Video {...ui.video} />
      </Section>
      <Section
        icons={ui.suite.icons}
        namespace={SectionNamespace.UISuite}
        title={{ text: "ui.suite.title" }}
        description={{ text: "ui.suite.description" }}
      >
        <Cards
          appearance={CardsAppearance.InlineAccentLink}
          cards={ui.suite.links}
          className={SectionNamespace.UISuite}
        />
      </Section>
      <Section
        namespace={SectionNamespace.UICli}
        title={{ text: "ui.cli.title" }}
        description={{ text: "ui.cli.description" }}
        links={details.links}
        icons={details.icons}
      >
        <Terminal id={Terminals.AristoByteUICLI} />
      </Section>
    </>
  );
}
