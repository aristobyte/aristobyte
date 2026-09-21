import * as React from "react";

import {
  Card,
  Cards,
  Hero,
  Section,
  Slide,
  Slider,
  Tab,
  Tabs,
} from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function CaseStudiesPage() {
  const { heroIcons, insights } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={heroIcons.default}
        titleKey="insights.case-studies.hero.title"
        subtitleKey="insights.case-studies.hero.subtitle"
        descriptionKey="insights.case-studies.hero.description"
      />
      <Section
        icons={insights.caseStudies.icons}
        namespace={SectionNamespace.CaseStudies}
        title={{ textKey: "insights.case-studies.section.title" }}
      >
        <Tabs
          className="case-studies__tabs"
          listAriaLabelKey="insights.case-studies.filters.aria"
        >
          {insights.caseStudies.categories.map((category) => {
            const filteredSnapshots =
              category.id === "all"
                ? insights.caseStudies.snapshots
                : insights.caseStudies.snapshots.filter(
                    (snapshot) => snapshot.categoryId === category.id,
                  );

            return (
              <Tab
                key={category.id}
                id={category.id}
                labelKey={category.labelKey}
              >
                <Slider
                  slidesToShow={1}
                  slidesToScroll={1}
                  responsive={[
                    {
                      minWidth: 0,
                      slidesToShow: 1,
                      slidesToScroll: 1,
                      showDots: false,
                    },
                    {
                      minWidth: 825,
                      slidesToShow: 2,
                      slidesToScroll: 1,
                      showDots: true,
                    },
                    {
                      minWidth: 1200,
                      slidesToShow: 3,
                      slidesToScroll: 2,
                      showDots: true,
                    },
                  ]}
                  labelKeys={{
                    itemKey: "insights.case-studies.labels.snapshot",
                    previousKey: "insights.social.slider.previous",
                    nextKey: "insights.social.slider.next",
                    goToKey: "insights.social.slider.go-to",
                  }}
                  showDots
                  dotMode="page"
                >
                  {filteredSnapshots.map((item) => (
                    <Slide key={item.id}>
                      <Card
                        appearance={CardsAppearance.SnapshotFlow}
                        card={item}
                      />
                    </Slide>
                  ))}
                </Slider>
              </Tab>
            );
          })}
        </Tabs>
      </Section>
      <Section
        namespace={SectionNamespace.Authors}
        title={{ textKey: "insights.case-studies.authors.title" }}
      >
        <Cards
          appearance={CardsAppearance.SnapshotFlow}
          cards={insights.caseStudies.authorCards}
          className="case-studies-authors"
        />
      </Section>
    </>
  );
}
