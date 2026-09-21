"use client";

import * as React from "react";

import { SmartLink } from "@/components";
import { useTranslate } from "@/context";
import { Icons, Align, SectionNamespace, HeroIcons } from "@/config";

import "./Section.scss";

type ComponentIconType = {
  type: HeroIcons.COMPONENT;
  id: keyof typeof Icons;
  size?: number;
};
type ImageIconType = {
  type: HeroIcons.IMAGE;
  id: string;
  src: string;
  alt?: string;
  size?: number;
};

type IconType = ComponentIconType | ImageIconType;

export type SectionTitleType = {
  textKey: string;
  align?: Align;
};

export type SectionDescriptionType = {
  textKey: string;
  align?: Align;
};

type SectionProps = {
  namespace: SectionNamespace;
  icons?: IconType[];
  title?: SectionTitleType;
  description?: SectionDescriptionType;
  heading?: React.ReactNode;
  links?: Array<{
    labelKey: string;
    href: string;
    icon?: string;
    appearance?: "pill" | "button";
  }>;
  children?: React.ReactNode;
};

const renderIcon = (icon: IconType & { index: number }) => {
  switch (icon.type) {
    case HeroIcons.COMPONENT:
      return (
        <span key={`${icon.id} ${icon.index}`} className="section__icon">
          <span className="section__icon-glyph">
            {Icons[icon.id as keyof typeof Icons]({
              size: icon.size,
            })}
          </span>
        </span>
      );
    case HeroIcons.IMAGE:
      return (
        <span key={`${icon.id} ${icon.index}`} className="section__icon">
          <span
            className="section__icon-glyph section__icon-glyph--image"
            style={{ width: icon.size || 64 }}
          >
            <img src={icon.src} alt={icon.alt} />
          </span>
        </span>
      );
    default:
      return null;
  }
};

export const Section = ({
  namespace,
  icons,
  title,
  description,
  heading,
  links,
  children,
}: SectionProps) => {
  const { t } = useTranslate();
  const titleAlign = title?.align ?? Align.CENTER;
  const descriptionAlign = description?.align ?? Align.CENTER;
  const hasHeading = Boolean(title?.textKey || description || heading);

  return (
    <section
      id={namespace}
      className={`section section--${namespace} ${namespace}`}
    >
      <div className={`section__container ${namespace}__container`}>
        {hasHeading && (
          <div className={`section__heading ${namespace}__heading`}>
            {icons &&
              icons.map((icon, icondIndex) =>
                renderIcon({ ...icon, index: icondIndex }),
              )}
            {!!heading && heading}
            {!heading && (
              <>
                {title?.textKey && (
                  <h2
                    className={`section__title section__title--${titleAlign} ${namespace}__title`}
                  >
                    {t(title.textKey)}
                  </h2>
                )}
                {description?.textKey && (
                  <p
                    className={`section__description section__description--${descriptionAlign} ${namespace}__description`}
                  >
                    {t(description.textKey)}
                  </p>
                )}
              </>
            )}
          </div>
        )}
        {!!links?.length && (
          <div className="section__actions">
            {links.map(({ href, labelKey, icon, appearance = "pill" }) => (
              <SmartLink
                key={href}
                className={
                  appearance === "button" ? "section__link" : "section__action"
                }
                href={href}
              >
                {appearance === "pill" && (
                  <span className="section__action-icon">
                    {Icons[(icon || "ArrowUpRight") as keyof typeof Icons]?.({
                      size: 16,
                    }) ?? null}
                  </span>
                )}
                <span>{t(labelKey)}</span>
              </SmartLink>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
