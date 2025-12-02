
// o src/app/dashboard/page.tsx si lo tienes en /dashboard

import { AppShell } from "@/shared/layout/AppShell";
import {
  ContentLayout,
  Container,
  Header,
  Link,
  BreadcrumbGroup,
} from "@cloudscape-design/components";

export default function DashboardPage() {
  return (
      <ContentLayout
        defaultPadding
      breadcrumbs={
          <BreadcrumbGroup
            items={[
              { text: 'Home', href: '#' },
              { text: 'Dashboard', href: '#' },
            ]}
          />
        }
        header={
          <Header
            variant="h1"
            description="Overview of your warehouse."
            info={
              <Link variant="info" href="/help/dashboard">
                Info
              </Link>
            }
          >
            Dashboard
          </Header>
        }
      >
        <Container
          header={<Header variant="h2">Dashboard content</Header>}
        >
          Dashboard with Diferents Actions and Views
          {/* aquí luego metes tus componentes reales: cards, charts, etc. */}
        </Container>
      </ContentLayout>
  );
}
