import * as React from "react";

import { SmartLink } from "@/components";
import { Icons } from "@/config";

import "./GoBackButton.scss";

export const GoBackButton = () => (
  <SmartLink href="/compliance" className="go-back-button">
    <Icons.ArrowLeft />
  </SmartLink>
);
