"use client";

import * as React from "react";
import Image from "next/image";
import { useTranslate } from "@/context";

import "./Video.scss";

export type VideoPropsType = {
  titleKey?: string;
  src?: string;
  allow?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy | undefined;
  allowFullScreen?: boolean;
  placeholderImageSrc?: string;
  placeholderAltKey?: string;
  placeholderBadgeKey?: string;
};

export const Video = ({
  src,
  titleKey,
  allow,
  referrerPolicy,
  allowFullScreen,
  placeholderImageSrc = "/og-image-1200x630.png",
  placeholderAltKey,
  placeholderBadgeKey,
}: VideoPropsType) => {
  const { t } = useTranslate();

  if (!src) {
    return (
      <div className="video video--placeholder">
        <Image
          src={placeholderImageSrc}
          alt={placeholderAltKey ? t(placeholderAltKey) : ""}
          width={1200}
          height={630}
          className="video__image"
        />
        {placeholderBadgeKey && (
          <div className="video__badge">{t(placeholderBadgeKey)}</div>
        )}
      </div>
    );
  }

  return (
    <div className="video">
      <iframe
        className="video__frame"
        src={src}
        title={titleKey ? t(titleKey) : "Video"}
        allow={allow}
        referrerPolicy={referrerPolicy}
        allowFullScreen={allowFullScreen}
      />
    </div>
  );
};
