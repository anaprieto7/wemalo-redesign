"use client";

import React, { useEffect } from "react";
import AppLayout from "@cloudscape-design/components/app-layout";
import { WemaloSideNavigation } from "./SideNavigation";
import { usePathname } from "next/navigation";
import { Theme, applyTheme } from "@cloudscape-design/components/theming";
import { wemaloTheme } from "@/theme/wemalo-theme";
import { WemaloTopNavigation } from "./TopNavigation";


export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";

  useEffect(() => {
    const { reset } = applyTheme({ theme: wemaloTheme });
    return reset;
  }, []);

  return (
    <>
    <WemaloTopNavigation />

<AppLayout
  navigation={<WemaloSideNavigation />}
  content={children}
/>

    </>
  );
}
