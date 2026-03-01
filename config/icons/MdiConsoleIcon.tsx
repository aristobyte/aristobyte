import * as React from "react";
import { type IconPropsType } from "@aristobyte-ui/utils";

const BODY = `<path fill="currentColor" d="M20 19V7H4v12zm0-16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-7 14v-2h5v2zm-3.42-4L5.57 9H8.4l3.3 3.3c.39.39.39 1.03 0 1.42L8.42 17H5.59z"/>`;

export const MdiConsoleIcon = ({ size = 24, color = "currentColor", colors }: IconPropsType) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    color={colors?.[0] || color}
    dangerouslySetInnerHTML={{ __html: BODY }}
  />
);
