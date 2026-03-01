"use client";

import * as React from "react";

import { ModalEvents } from "@/config";

export type ModalEventPayloadMapType = {
  [ModalEvents.AppsProductDetails]: {
    productId:
      | "aristobyte-ui"
      | "aristobyte-ui-cli"
      | "aristo-badges"
      | "aristo-theme"
      | "aristo-repo";
  };
};

type OpenModalType = {
  (callback?: () => void): void;
  <TEvent extends ModalEvents>(
    event: TEvent,
    payload: ModalEventPayloadMapType[TEvent],
    callback?: () => void,
  ): void;
};

type ModalContextType = {
  isOpen: boolean;
  event: ModalEvents | null;
  payload: ModalEventPayloadMapType[ModalEvents] | null;
  open: OpenModalType;
  close: (callback?: () => void) => void;
};

const noop = () => {};

const ModalContext = React.createContext<ModalContextType>({
  isOpen: false,
  event: null,
  payload: null,
  open: noop as OpenModalType,
  close: noop,
});

export type ModalProviderPropsType = {
  children: React.ReactNode;
};

export const ModalProvider = ({ children }: ModalProviderPropsType) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [event, setEvent] = React.useState<ModalEvents | null>(null);
  const [payload, setPayload] = React.useState<
    ModalEventPayloadMapType[ModalEvents] | null
  >(null);
  const clearStateTimeoutRef = React.useRef<number | null>(null);

  const open = React.useCallback<OpenModalType>(
    (
      eventOrCallback?:
        | ModalEvents
        | (() => void),
      nextPayload?: ModalEventPayloadMapType[ModalEvents],
      callback?: () => void,
    ) => {
      if (typeof eventOrCallback === "function") {
        setIsOpen(true);
        eventOrCallback();
        return;
      }

      if (eventOrCallback) {
        setEvent(eventOrCallback);
      }

      if (nextPayload) {
        setPayload(nextPayload);
      }

      if (clearStateTimeoutRef.current) {
        window.clearTimeout(clearStateTimeoutRef.current);
        clearStateTimeoutRef.current = null;
      }

      setIsOpen(true);

      if (callback) {
        callback();
      }
    },
    [],
  );

  const close = React.useCallback((callback?: () => void) => {
    setIsOpen(false);

    if (callback) {
      callback();
    }

    if (clearStateTimeoutRef.current) {
      window.clearTimeout(clearStateTimeoutRef.current);
    }

    clearStateTimeoutRef.current = window.setTimeout(() => {
      setEvent(null);
      setPayload(null);
      clearStateTimeoutRef.current = null;
    }, 240);
  }, []);

  React.useEffect(
    () => () => {
      if (clearStateTimeoutRef.current) {
        window.clearTimeout(clearStateTimeoutRef.current);
      }
    },
    [],
  );

  const value = React.useMemo(
    () => ({ isOpen, event, payload, open, close }),
    [close, event, isOpen, open, payload],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

export const useModal = () => React.useContext(ModalContext);
