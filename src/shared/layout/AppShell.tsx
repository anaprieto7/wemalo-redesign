// src/shared/layout/AppShell.tsx
"use client";

import React, { useEffect } from "react";
import AppLayout from "@cloudscape-design/components/app-layout";
import { BreadcrumbGroup, BreadcrumbGroupProps } from "@cloudscape-design/components";

import { WemaloSideNavigation } from "./SideNavigation";
import { WemaloTopNavigation } from "./TopNavigation";

import { applyTheme } from "@cloudscape-design/components/theming";
// src/shared/layout/AppShell.tsx
import { wemaloTheme } from "@/theme/wemalo-theme";


type AppShellProps = {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbGroupProps["items"];
  tools?: React.ReactNode; // para HelpPanel más adelante
};

export function AppShell({ children, breadcrumbs, tools }: AppShellProps) {
  useEffect(() => {
    const { reset } = applyTheme({ theme: wemaloTheme });
    return reset;
  }, []);

  return (
    <>
      <WemaloTopNavigation />

      <AppLayout
        navigation={<WemaloSideNavigation />}
        navigationOpen
        breadcrumbs={
          breadcrumbs ? <BreadcrumbGroup items={breadcrumbs} /> : undefined
        }
        tools={tools}
        content={children}
      />
    </>
  );
}
