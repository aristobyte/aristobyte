"use client";

import * as React from "react";

import { Portal } from "@/components/Portal";
import { useTranslate } from "@/context";
import { Icons } from "@/config";

import "./Modal.scss";

export type ModalPropsType = {
  isOpen: boolean;
  title: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
};

export const Modal = ({ isOpen, title, onClose, children }: ModalPropsType) => {
  const { t } = useTranslate();

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <Portal>
      <div
        className={`modal ${isOpen ? "modal--open" : "modal--closing"}`}
        role="presentation"
      >
        <button
          type="button"
          className="modal__overlay"
          onClick={onClose}
          aria-label={t("modal.close")}
        />
        <section className="modal__panel" role="dialog" aria-modal="true">
          <header className="modal__header">
            <h3 className="modal__title">{title}</h3>
            <button
              className="modal__close"
              type="button"
              onClick={onClose}
              aria-label={t("modal.close")}
            >
              {Icons.Close({ size: 20 })}
            </button>
          </header>
          <div className="modal__content">{children}</div>
        </section>
      </div>
    </Portal>
  );
};
