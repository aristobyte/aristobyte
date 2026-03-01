import * as React from "react";
import { type IconPropsType } from "@aristobyte-ui/utils";

const BODY = `<path fill="currentColor" d="M3 1c-1.11 0-2 .89-2 2v11c0 1.11.89 2 2 2h11c1.11 0 2-.89 2-2v-3h-2v3H3V3h11v2h2V3c0-1.11-.89-2-2-2M9 7c-1.11 0-2 .89-2 2v3h2V9h11v11H9v-2H7v2c0 1.11.89 2 2 2h11c1.11 0 2-.89 2-2V9c0-1.11-.89-2-2-2z"/>`;

export const MdiVectorLinkIcon = ({ size = 24, color = "currentColor", colors }: IconPropsType) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    color={colors?.[0] || color}
    dangerouslySetInnerHTML={{ __html: BODY }}
  />
);
