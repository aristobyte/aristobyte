"use client";

import * as React from "react";
import { CookieConsentProvider, ModalProvider, TranslateProvider } from "@/context";

export type ClientProvidersPropsType = {
  children: React.ReactNode;
};

export const ClientProviders = ({ children }: ClientProvidersPropsType) => {
  return (
    <TranslateProvider>
      <CookieConsentProvider>
        <ModalProvider>{children}</ModalProvider>
      </CookieConsentProvider>
    </TranslateProvider>
  );
};
