import * as React from "react";
import { type IconPropsType } from "@aristobyte-ui/utils";

const BODY = `<path fill="currentColor" d="M2 2h6v2h8V2h6v6h-2v8h2v6h-6v-2H8v2H2v-6h2V8H2zm14 6V6H8v2H6v8h2v2h8v-2h2V8zM4 4v2h2V4zm14 0v2h2V4zM4 18v2h2v-2zm14 0v2h2v-2z"/>`;

export const MdiVectorSquareIcon = ({ size = 24, color = "currentColor", colors }: IconPropsType) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    color={colors?.[0] || color}
    dangerouslySetInnerHTML={{ __html: BODY }}
  />
);
