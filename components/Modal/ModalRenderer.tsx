"use client";

import * as React from "react";

import { ProductDetails } from "@/components/ProductDetails";
import { useModal, useTranslate } from "@/context";
import { ModalEvents, useConfig } from "@/config";
import { Modal } from "./index";

export const ModalRenderer = () => {
  const { isOpen, event, payload, close } = useModal();
  const { t } = useTranslate();
  const { apps } = useConfig();

  if (!event || !payload) {
    return null;
  }

  switch (event) {
    case ModalEvents.AppsProductDetails: {
      const product = apps.products.find((item) => item.id === payload.productId);

      if (!product) {
        return null;
      }

      return (
        <Modal isOpen={isOpen} title={t(product.titleKey)} onClose={() => close()}>
          <ProductDetails productId={payload.productId} />
        </Modal>
      );
    }
    default:
      return null;
  }
};
