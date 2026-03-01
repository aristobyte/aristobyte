"use client";

import * as React from "react";
import Image from "next/image";

import { Cards, SmartLink, Terminal } from "@/components";
import {
  useModal,
  useTranslate,
  type ModalEventPayloadMapType,
} from "@/context";
import { CardsAppearance, Icons, ModalEvents, Terminals, useConfig } from "@/config";

import "./ProductDetails.scss";

type ProductDetailsPropsType = {
  productId: ModalEventPayloadMapType[ModalEvents.AppsProductDetails]["productId"];
};

type ProductDetailsLinkType = {
  href: string;
  labelKey: string;
  icon?: string;
  iconName?: string;
  appearance?: "pill" | "button";
};

type ProductDetailsFeatureType = {
  id: string;
  titleKey: string;
  descriptionKey: string;
};

type ProductDetailsPayloadType = {
  descriptionKey?: string;
  links: ProductDetailsLinkType[];
  features: ProductDetailsFeatureType[];
};

type ProductIdType =
  ModalEventPayloadMapType[ModalEvents.AppsProductDetails]["productId"];

type DemoRendererType = () => React.ReactNode;

const demos: Partial<Record<ProductIdType, DemoRendererType>> = {
  "aristobyte-ui-cli": () => <Terminal id={Terminals.AristoByteUICLI} />,
};

const getProductDetailsPayload = (
  productId: ProductDetailsPropsType["productId"],
  apps: ReturnType<typeof useConfig>["apps"],
  ui: ReturnType<typeof useConfig>["ui"],
): ProductDetailsPayloadType => {
  if (productId === "aristobyte-ui") {
    const uiDetails = apps.pages["aristobyte-ui"]?.details;

    return {
      descriptionKey: uiDetails?.descriptionKey || "ui.suite.description",
      links: ui.suite.links as ProductDetailsLinkType[],
      features: (uiDetails?.features as ProductDetailsFeatureType[]) || [],
    };
  }

  const pageDetails = apps.pages[productId]?.details;

  if (!pageDetails) {
    return {
      descriptionKey: "ui.suite.description",
      links: ui.suite.links as ProductDetailsLinkType[],
      features: [],
    };
  }

  return {
    descriptionKey: pageDetails?.descriptionKey,
    links: pageDetails.links as ProductDetailsLinkType[],
    features: pageDetails.features as ProductDetailsFeatureType[],
  };
};

export const ProductDetails = ({ productId }: ProductDetailsPropsType) => {
  const { t } = useTranslate();
  const { close } = useModal();
  const { apps, ui } = useConfig();
  const product = apps.products.find((item) => item.id === productId);

  if (!product) {
    return null;
  }

  const details = getProductDetailsPayload(productId, apps, ui);

  return (
    <article className="product-details-modal">
      <div className="product-details-modal__hero">
        <div className="product-details-modal__logo-wrap">
          <Image
            className="product-details-modal__logo"
            src={product.imageSrc}
            alt=""
            width={56}
            height={56}
          />
        </div>
        <div className="product-details-modal__meta">
          <span
            className={`product-details-modal__status product-details-modal__status--${product.status}`}
          >
            {t(product.statusKey)}
          </span>
          <p className="product-details-modal__author">
            {t(product.authorKey)}
          </p>
        </div>
      </div>

      {details.descriptionKey && (
        <p className="product-details-modal__description">
          {t(details.descriptionKey)}
        </p>
      )}

      <SmartLink
        href={product.href}
        className="product-details-modal__primary-link"
        onClick={() => close()}
      >
        <span>{t(product.actionLabelKey)}</span>
      </SmartLink>

      {!!details.links.length && (
        <div className="product-details-modal__links">
          {details.links.map((link, index) => (
            <SmartLink
              key={`${product.id}-${link.href}`}
              href={link.href}
              style={
                {
                  "--link-delay": `${index * 40}ms`,
                } as React.CSSProperties
              }
              className={
                link.appearance === "button"
                  ? "product-details-modal__button-link"
                  : "product-details-modal__pill-link"
              }
            >
              {link.appearance !== "button" && (
                <span className="product-details-modal__pill-icon">
                  {Icons[
                    (link.icon || link.iconName || "ArrowUpRight") as keyof typeof Icons
                  ]?.({ size: 16 }) ?? null}
                </span>
              )}
              <span>{t(link.labelKey)}</span>
            </SmartLink>
          ))}
        </div>
      )}

      {demos[productId] && (
        <div className="product-details-modal__demo">{demos[productId]()}</div>
      )}

      {!!details.features.length && (
        <Cards
          appearance={CardsAppearance.Solid}
          cards={details.features}
          className="product-details-modal__features"
        />
      )}
    </article>
  );
};
