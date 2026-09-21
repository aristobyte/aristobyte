"use client";

import * as React from "react";
import { Link } from "react-scroll";

import { SmartLink, Gradient } from "@/components";
import { Icons, HEADER_SIZE, LinkType } from "@/config";
import { useTranslate } from "@/context";

import "./Hero.scss";

export type HeroPropsType = {
  withGradient?: boolean;
  icons?: { id: keyof typeof Icons; size?: number }[];
  subtitleKey?: string;
  titleKey?: string;
  descriptionKey?: string;
  linkTextKey?: string;
  links?: {
    id: string;
    href: string;
    type: LinkType;
    labelKey: string;
  }[];
};

const offset = -HEADER_SIZE - 20;

export const Hero = ({
  withGradient,
  icons,
  subtitleKey,
  titleKey,
  descriptionKey,
  linkTextKey,
  links,
}: HeroPropsType) => {
  const { t } = useTranslate();

  return (
    <section className="hero">
      {withGradient && <Gradient id="hero" preventMotionAnimation />}
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__icons">
            {icons &&
              icons.map(({ id, size }, index) => (
                <span
                  key={`${id}-${index}`}
                  className="hero__icon hero__animate hero__animate--icon"
                >
                  <span className="hero__icon-glyph">
                    {Icons[id]({ size: size || "100%" })}
                  </span>
                </span>
              ))}
          </div>
          {subtitleKey && (
            <h3 className="hero__subtitle hero__animate hero__animate--subtitle">
              {t(subtitleKey)}
            </h3>
          )}
          {titleKey && (
            <h2 className="hero__title hero__animate hero__animate--title">
              {t(titleKey)}
            </h2>
          )}
          {descriptionKey && (
            <p className="hero__description hero__animate hero__animate--description">
              {t(descriptionKey)}
            </p>
          )}
        </div>
        {links && linkTextKey && (
          <ul className="hero__links">
            {links.map(({ id, href, type, labelKey }) => (
              <li
                key={id}
                className={`hero__item hero__item--${id} hero__animate hero__animate--links`}
              >
                {type === LinkType.NEXT_LINK && (
                  <SmartLink
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="hero__link"
                  >
                    <span>{t(labelKey)}</span>
                  </SmartLink>
                )}
                {type === LinkType.SCROLL_LINK && (
                  <Link offset={offset} to={href} className="hero__link">
                    <span>{t(labelKey)}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
