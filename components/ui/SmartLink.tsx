"use client";

import * as React from "react";
import NextLink from "next/link";

type SmartLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  style?: React.CSSProperties;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  id?: string;
  title?: string;
  role?: string;
  tabIndex?: number;
  "aria-label"?: string;
  "aria-current"?: React.AriaAttributes["aria-current"];
};

const isExternalHref = (href: string) =>
  href.startsWith("http://") ||
  href.startsWith("https://") ||
  href.startsWith("mailto:") ||
  href.startsWith("tel:");

export const SmartLink = ({
  href,
  className,
  children,
  onClick,
  style,
  target,
  rel,
  id,
  title,
  role,
  tabIndex,
  "aria-label": ariaLabel,
  "aria-current": ariaCurrent,
}: SmartLinkProps) => {
  const isExternal = isExternalHref(href);
  const resolvedTarget = isExternal
    ? (target ?? "_blank")
    : (target ?? "_self");
  const resolvedRel =
    isExternal && resolvedTarget === "_blank"
      ? (rel ?? "noopener noreferrer")
      : rel;

  if (isExternal) {
    return (
      <a
        className={className}
        href={href}
        target={resolvedTarget}
        rel={resolvedRel}
        onClick={onClick}
        style={style}
        id={id}
        title={title}
        role={role}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink
      className={className}
      href={href}
      target={resolvedTarget}
      rel={resolvedRel}
      onClick={onClick}
      style={style}
      id={id}
      title={title}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
    >
      {children}
    </NextLink>
  );
};
