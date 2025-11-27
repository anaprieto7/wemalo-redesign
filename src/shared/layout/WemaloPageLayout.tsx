"use client";

import React from "react";
import {
  BreadcrumbGroup,
  BreadcrumbGroupProps,
  Container,
  ContentLayout,
  Header,
  Link,
} from "@cloudscape-design/components";

type WemaloPageLayoutProps = {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbGroupProps["items"];
  infoLinkHref?: string;
  children: React.ReactNode;
};

export function WemaloPageLayout({
  title,
  description,
  breadcrumbs,
  infoLinkHref,
  children,
}: WemaloPageLayoutProps) {
  return (
    <ContentLayout
      defaultPadding
      headerVariant="high-contrast"
      header={
        <Header
          variant="h1"
          description={description}
          info={
            infoLinkHref ? (
              <Link variant="info" href={infoLinkHref}>
                Info
              </Link>
            ) : undefined
          }
        >
          {title}
        </Header>
      }
      breadcrumbs={
        breadcrumbs ? <BreadcrumbGroup items={breadcrumbs} /> : undefined
      }
    >
      <Container>{children}</Container>
    </ContentLayout>
  );
}
