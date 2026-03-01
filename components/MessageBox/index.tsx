"use client";

import * as React from "react";

import { useTranslate } from "@/context";

import "./MessageBox.scss";

export type MessageBoxPropsType = {
  type: "info";
  titleKey: string;
  descriptionKey: string;
  className?: string;
};

export const MessageBox = ({
  type,
  titleKey,
  descriptionKey,
  className,
}: MessageBoxPropsType) => {
  const { t } = useTranslate();

  return (
    <div className={["message-box", `message-box--${type}`, className].filter(Boolean).join(" ")}>
      <h4 className="message-box__title">{t(titleKey)}</h4>
      <p className="message-box__description">{t(descriptionKey)}</p>
    </div>
  );
};
