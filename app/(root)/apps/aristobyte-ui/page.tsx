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
        titleKey="ui.hero.title"
        subtitleKey="ui.hero.subtitle"
        descriptionKey="ui.hero.description"
      />
      <Section
        namespace={SectionNamespace.UIOverview}
        title={{ textKey: "ui.overview.title" }}
        description={{ textKey: "ui.overview.description" }}
      >
        <Video {...ui.video} />
      </Section>
      <Section
        icons={ui.suite.icons}
        namespace={SectionNamespace.UISuite}
        title={{ textKey: "ui.suite.title" }}
        description={{ textKey: "ui.suite.description" }}
      >
        <Cards
          appearance={CardsAppearance.InlineAccentLink}
          cards={ui.suite.links}
          className={SectionNamespace.UISuite}
        />
      </Section>
      <Section
        namespace={SectionNamespace.UICli}
        title={{ textKey: "ui.cli.title" }}
        description={{ textKey: "ui.cli.description" }}
        links={details.links}
        icons={details.icons}
      >
        <Terminal id={Terminals.AristoByteUICLI} />
      </Section>
    </>
  );
}
