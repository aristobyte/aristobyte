import * as React from "react";

import { Cards, Hero, MessageBox, Section, Tab, Tabs } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function EngineeringNotesPage() {
  const { heroIcons, insights } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        title="insights.engineering-notes.hero.title"
        subtitle="insights.engineering-notes.hero.subtitle"
        description="insights.engineering-notes.hero.description"
      />

      <Section
        icons={insights.engineeringNamespaces.icons}
        namespace={SectionNamespace.EngineeringNamespaces}
        title={{ text: "insights.engineering-notes.sections.namespaces.title" }}
        description={{
          text: "insights.engineering-notes.sections.namespaces.description",
        }}
      >
        <Cards
          appearance={CardsAppearance.EngineeringNamespace}
          cards={insights.engineeringNamespaces.cards}
          className={SectionNamespace.EngineeringNamespaces}
        />
      </Section>

      <Section
        icons={insights.engineeringNotes.icons}
        namespace={SectionNamespace.EngineeringNotes}
        title={{ text: "insights.engineering-notes.section.title" }}
        description={{ text: "insights.engineering-notes.section.description" }}
      >
        <Tabs
          className={SectionNamespace.EngineeringNotes}
          listAriaLabelKey={"insights.engineering-notes.filters.aria"}
        >
          {insights.engineeringNotes.filters.map((filter) => {
            const filteredNotes =
              filter.id === "all"
                ? insights.engineeringNotes.notes
                : insights.engineeringNotes.notes.filter(
                    (note) => note.type === filter.id,
                  );

            return (
              <Tab key={filter.id} id={filter.id} labelKey={filter.labelKey}>
                {filteredNotes.length === 0 ? (
                  <MessageBox
                    type={insights.engineeringNotes.notesEmptyMessageBox.type}
                    titleKey={
                      insights.engineeringNotes.notesEmptyMessageBox.titleKey
                    }
                    descriptionKey={
                      insights.engineeringNotes.notesEmptyMessageBox
                        .descriptionKey
                    }
                    className="engineering-notes__empty"
                  />
                ) : (
                  <Cards
                    appearance={CardsAppearance.MetaEntry}
                    cards={filteredNotes.map((note) => ({
                      ...note,
                      iconName:
                        insights.engineeringNotes.noteTypeIcon[note.type],
                    }))}
                    className={SectionNamespace.EngineeringNotes}
                  />
                )}
              </Tab>
            );
          })}
        </Tabs>
        <Cards
          appearance={CardsAppearance.Solid}
          cards={insights.engineeringNotes.deepDives}
          className={SectionNamespace.EngineeringTooling}
        />
      </Section>
    </>
  );
}
