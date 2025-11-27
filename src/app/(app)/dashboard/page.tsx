import { WemaloPageLayout } from "@/shared/layout/WemaloPageLayout";

export default function DashboardPage() {
  return (
    <WemaloPageLayout
      title="Dashboard"
      breadcrumbs={[{ text: "Dashboard", href: "/dashboard" }]}
      description="Overview of your warehouse."
      infoLinkHref="/help/dashboard"
    >
      <div>Dashboard with Diferents Actions and Views</div>
    </WemaloPageLayout>
  );
}
