"use client";

import * as React from "react";
import { AnsiUp } from "ansi_up";

import { useTranslate } from "@/context";
import { Terminals } from "@/config";

import "./Terminal.scss";

export type TerminalPropsType = {
  id: Terminals;
};

const getAnsiSourceById = (id: Terminals): string => {
  switch (id) {
    case Terminals.AristoByteUICLI:
    default:
      return "/aristobyte-ui-cli.ansi";
  }
};

export const Terminal = ({ id }: TerminalPropsType) => {
  const { t } = useTranslate();
  const ansiUp = React.useMemo(() => {
    const instance = new AnsiUp();
    instance.use_classes = false;
    return instance;
  }, []);
  const [html, setHtml] = React.useState("");

  const normalizeAnsi = React.useCallback((input: string) => {
    return input
      .replaceAll("\\u001b", "\u001b")
      .replaceAll("\\x1b", "\u001b")
      .replaceAll("\\e", "\u001b");
  }, []);

  React.useEffect(() => {
    let isMounted = true;

    const load = async () => {
      const res = await fetch(getAnsiSourceById(id), { cache: "no-store" });
      const text = await res.text();
      const normalized = normalizeAnsi(text);

      if (isMounted) {
        setHtml(ansiUp.ansi_to_html(normalized));
      }
    };

    load().catch((error) => {
      // eslint-disable-next-line no-console
      console.error("Failed to load terminal ANSI file:", error);

      const esc = "\u001b";
      const fallback = `${esc}[31m${t(`ui.cli.terminal.${id}.error-title`)}${esc}[0m ${esc}[90m${t(`ui.cli.terminal.${id}.error-description`)}${esc}[0m\\n`;

      if (isMounted) {
        setHtml(ansiUp.ansi_to_html(fallback));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [ansiUp, id, normalizeAnsi, t]);

  return (
    <div className="terminal">
      <div className="terminal__header">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">{t(`ui.cli.terminal.${id}.title`)}</span>
        <span className="terminal__hint">{t(`ui.cli.terminal.${id}.hint`)}</span>
      </div>
      <pre
        className="terminal__body"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};
