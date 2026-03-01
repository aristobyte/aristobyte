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
        title="insights.case-studies.hero.title"
        subtitle="insights.case-studies.hero.subtitle"
        description="insights.case-studies.hero.description"
      />
      <Section
        icons={insights.caseStudies.icons}
        namespace={SectionNamespace.CaseStudies}
        title={{ text: "insights.case-studies.section.title" }}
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
                    item: "insights.case-studies.labels.snapshot",
                    previous: "insights.social.slider.previous",
                    next: "insights.social.slider.next",
                    goTo: "insights.social.slider.go-to",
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
        title={{ text: "insights.case-studies.authors.title" }}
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
