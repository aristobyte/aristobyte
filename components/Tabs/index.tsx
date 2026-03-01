"use client";

import * as React from "react";

import "./Tabs.scss";
import { useTranslate } from "@context";

export type TabPropsType = {
  id: string;
  labelKey: string;
  children: React.ReactNode;
};

type TabsPropsType = {
  children: React.ReactNode;
  className?: string;
  listAriaLabelKey?: string;
};

type TabElementType = React.ReactElement<TabPropsType, typeof Tab>;

type ParsedTabType = {
  key: string;
  labelKey: string;
  panel: React.ReactNode;
};

const getClassName = (...classes: Array<string | undefined>) =>
  classes.filter(Boolean).join(" ");

export const Tab = ({ children }: TabPropsType) => <>{children}</>;
Tab.displayName = "Tab";

const isTabElement = (node: React.ReactNode): node is TabElementType => {
  if (!React.isValidElement(node)) {
    return false;
  }

  const props = node.props as Partial<TabPropsType> | null;
  if (!props) {
    return false;
  }

  return typeof props.id === "string" && typeof props.labelKey === "string";
};

const getDomSafeId = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export const Tabs = ({
  children,
  className,
  listAriaLabelKey,
}: TabsPropsType) => {
  const { t } = useTranslate();
  const childNodes = React.Children.toArray(children).filter(
    (node) => node !== null && node !== undefined && typeof node !== "boolean",
  );
  const tabElements = childNodes.filter(isTabElement);

  if (tabElements.length !== childNodes.length) {
    throw new Error("[Tabs] Only <Tab /> components are allowed as children.");
  }

  const [activeIndex, setActiveIndex] = React.useState(0);
  const tabs = React.useMemo<ParsedTabType[]>(
    () =>
      tabElements.map((tab, index) => ({
        key: `${getDomSafeId(tab.props.id) || "tab"}-${index}`,
        labelKey: tab.props.labelKey,
        panel: tab.props.children,
      })),
    [tabElements],
  );

  React.useEffect(() => {
    if (tabs.length === 0) {
      return;
    }
    if (activeIndex >= tabs.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, tabs.length]);

  if (tabs.length === 0) {
    return null;
  }

  const activeTab = tabs[activeIndex] ?? tabs[0];

  return (
    <div className={getClassName("tabs", className)}>
      <div
        className={getClassName("tabs__list")}
        role="tablist"
        aria-label={listAriaLabelKey && t(listAriaLabelKey)}
      >
        {tabs.map((tab, index) => {
          return (
            <button
              key={tab.key}
              className="tabs__trigger"
              data-active={index === activeIndex}
              id={`tab-${tab.key}`}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={`tabpanel-${tab.key}`}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              {t(tab.labelKey)}
            </button>
          );
        })}
      </div>

      <div
        key={activeTab.key}
        className={getClassName("tabs__panel")}
        id={`tabpanel-${activeTab.key}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab.key}`}
      >
        {activeTab.panel}
      </div>
    </div>
  );
};
