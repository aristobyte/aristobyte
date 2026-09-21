import * as React from "react";

import { Hero, Section, Cards, Tabs, Tab, MessageBox } from "@/components";
import { CardsAppearance, SectionNamespace, useConfig } from "@/config";

export default function Home() {
  const { apps } = useConfig();

  return (
    <>
      <Hero
        withGradient
        icons={apps.heroIcons.default}
        titleKey="apps.hero.title"
        subtitleKey="apps.hero.subtitle"
        descriptionKey="apps.hero.description"
      />
      <Section
        namespace={SectionNamespace.AppsRoadmap}
        title={{ textKey: "apps.roadmap.title" }}
        description={{ textKey: "apps.roadmap.description" }}
      >
        <Cards
          appearance={CardsAppearance.TopAccent}
          cards={apps.roadmap.items}
          className={SectionNamespace.AppsRoadmap}
        />
      </Section>
      <Section
        namespace={SectionNamespace.AppsProducts}
        title={{ textKey: "apps.products.title" }}
        description={{ textKey: "apps.products.description" }}
      >
        <Tabs
          className={SectionNamespace.AppsProducts}
          listAriaLabelKey={"apps.products.categories.aria"}
        >
          {apps.productCategories.map(({ id, labelKey }) => {
            const filteredProducts =
              id === "all"
                ? apps.products
                : apps.products.filter((product) =>
                    product.categoryIds.includes(id),
                  );

            return (
              <Tab key={id} id={id} labelKey={labelKey}>
                {filteredProducts.length === 0 ? (
                  <MessageBox
                    type={apps.productsEmptyMessageBox.type}
                    titleKey={apps.productsEmptyMessageBox.titleKey}
                    descriptionKey={apps.productsEmptyMessageBox.descriptionKey}
                    className="apps-products__empty"
                  />
                ) : (
                  <Cards
                    appearance={CardsAppearance.ShowcasePanel}
                    cards={filteredProducts}
                    className={SectionNamespace.AppsProducts}
                  />
                )}
              </Tab>
            );
          })}
        </Tabs>
      </Section>
      <Section
        namespace={SectionNamespace.AppsHighlights}
        title={{ textKey: "apps.highlights.title" }}
        description={{ textKey: "apps.highlights.description" }}
        icons={apps.highlights.icons}
        links={apps.highlights.links}
      />
    </>
  );
}
