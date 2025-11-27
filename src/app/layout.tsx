import type { Metadata } from "next";
import "@/app/globals.css";
import "@cloudscape-design/global-styles/index.css";

export const metadata: Metadata = {
  title: "WEMALO Redesign",
  description: "UI Redesign with Cloudscape Design System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
