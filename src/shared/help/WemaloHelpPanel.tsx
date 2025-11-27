"use client";

import React, { ReactNode } from "react";
import { HelpPanel } from "@cloudscape-design/components";

type WemaloHelpPanelProps = {
  title: string;
  children: ReactNode;
};

export function WemaloHelpPanel({ title, children }: WemaloHelpPanelProps) {
  return (
    <HelpPanel header={<h2>{title}</h2>}>
      {children}
    </HelpPanel>
  );
}
