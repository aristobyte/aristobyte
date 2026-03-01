import * as React from "react";
import { type IconPropsType } from "@aristobyte-ui/utils";

const BODY = `<path fill="currentColor" d="M17 19H7V5h10m0-4H7c-1.11 0-2 .89-2 2v18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2"/>`;

export const MdiCellphoneIcon = ({ size = 24, color = "currentColor", colors }: IconPropsType) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    color={colors?.[0] || color}
    dangerouslySetInnerHTML={{ __html: BODY }}
  />
);
