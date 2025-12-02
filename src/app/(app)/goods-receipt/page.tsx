// src/app/(app)/goods-receipt/orders-in/page.tsx
"use client";

import React, { useState } from "react";
import {
  Box,
  Button,
  ColumnLayout,
  Container,
  Header,
  Input,
  Pagination,
  Select,
  SelectProps,
  SpaceBetween,
  StatusIndicator,
  Table,
  Tabs,
  ContentLayout,
  BreadcrumbGroup,
  PropertyFilter,
  Link,
} from "@cloudscape-design/components";
import { AppShell } from "@/shared/layout/AppShell";

// ==== MOCK DATA ====

type OrdersInItem = {
  id: string;
  inOrderNumber: string;
  client: string;
  eta: string;
  lastBooking: string;
  storage: string;
  status: "draft" | "open" | "closed";
};

const MOCK_ORDERS_IN: OrdersInItem[] = [
  {
    id: "1",
    inOrderNumber: "163hx838",
    client: "Soheyl",
    eta: "20.09.2023",
    lastBooking: "27.02.2023 15:14",
    storage: "WEZ-01-A-01-01",
    status: "draft",
  },
  {
    id: "2",
    inOrderNumber: "94742EE0",
    client: "Fintex",
    eta: "20.09.2023",
    lastBooking: "27.02.2023 15:14",
    storage: "WEZ-01-A-01-01",
    status: "draft",
  },
  // añade más filas luego…
];

// opciones de filtros (Select)
const clientOptions: SelectProps.Option[] = [
  { label: "All clients", value: "all" },
  { label: "Soheyl", value: "soheyl" },
  { label: "Fintex", value: "fintex" },
  { label: "Synerlogis", value: "synerlogis" },
];

const storageOptions: SelectProps.Option[] = [
  { label: "All storages", value: "all" },
  { label: "WEZ-01-A-01-01", value: "wez-01" },
];

const orderTypeOptions: SelectProps.Option[] = [
  { label: "All order types", value: "all" },
  { label: "Standard GR", value: "standard" },
  { label: "Return inbound", value: "return" },
];

export default function GoodsReceiptOrdersInPage() {
  const [activeTabId, setActiveTabId] = useState<"draft" | "open" | "closed">(
    "draft"
  );

  const [selectedClient, setSelectedClient] =
    useState<SelectProps.Option | null>(clientOptions[0]);
  const [selectedStorage, setSelectedStorage] =
    useState<SelectProps.Option | null>(storageOptions[0]);
  const [selectedOrderType, setSelectedOrderType] =
    useState<SelectProps.Option | null>(orderTypeOptions[0]);
  const [searchText, setSearchText] = useState("");

  // filtrado básico
  const filteredItems = MOCK_ORDERS_IN.filter((item) => {
    if (item.status !== activeTabId) return false;

    if (selectedClient && selectedClient.value && selectedClient.value !== "all") {
      if (selectedClient.value.toLowerCase() !== item.client.toLowerCase()) {
        return false;
      }
    }

    if (selectedStorage && selectedStorage.value && selectedStorage.value !== "all") {
      if (selectedStorage.label !== item.storage) {
        return false;
      }
    }

    if (searchText.trim()) {
      const text = searchText.toLowerCase();
      const match =
        item.inOrderNumber.toLowerCase().includes(text) ||
        item.client.toLowerCase().includes(text) ||
        item.storage.toLowerCase().includes(text);
      if (!match) return false;
    }

    return true;
  });

  return (
    <ContentLayout
    
      breadcrumbs={
        <BreadcrumbGroup
          items={[
            { text: "Goods Receipt", href: "#" },
            { text: "Orders In", href: "#" },
          ]}
        />
      }
    header={
            <Header
              variant="h1"
              description="Delivery of goods arriving to the warehouse."
              actions={<Button variant="primary">+ Add Goods Order</Button>}
            >
              Goods Rece ipt orders
            </Header>
          }
    >
      <SpaceBetween size="l">
        {/* HEADER + TABS + FILTROS */}
        <Container
        >
          <Tabs
            onChange={({ detail }) =>
              setActiveTabId(detail.activeTabId as "draft" | "open" | "closed")
            }
            activeTabId={activeTabId}
            tabs={[
              { id: "draft", label: "Draft", content: null },
              { id: "open", label: "Open", content: null },
              { id: "closed", label: "Closed", content: null },
            ]}
          />

          <SpaceBetween size="m">
            <ColumnLayout columns={3}>
              <Select
                options={clientOptions}
                selectedOption={selectedClient}
                onChange={({ detail }) =>
                  setSelectedClient(detail.selectedOption)
                }
                placeholder="Client"
                selectedAriaLabel="Selected client"
              />
              <Select
                options={storageOptions}
                selectedOption={selectedStorage}
                onChange={({ detail }) =>
                  setSelectedStorage(detail.selectedOption)
                }
                placeholder="Storage"
                selectedAriaLabel="Selected storage"
              />
              <Select
                options={orderTypeOptions}
                selectedOption={selectedOrderType}
                onChange={({ detail }) =>
                  setSelectedOrderType(detail.selectedOption)
                }
                placeholder="Order type"
                selectedAriaLabel="Selected order type"
              />
            </ColumnLayout>
            <Input
              value={searchText}
              onChange={({ detail }) => setSearchText(detail.value)}
              placeholder="Search"
            />
          </SpaceBetween>
          <SpaceBetween size="l">
            <Table<OrdersInItem>
              variant="embedded"
              stickyHeader
              header={
                <Header
                  counter={`(${filteredItems.length})`}
                  description={`Delivery orders in status ${activeTabId}`}
                >
                  Incoming orders list
                </Header>
              }
              columnDefinitions={[
                {
                  id: "inOrderNumber",
                  header: "IN order number",
                  cell: item => <Link href="#">{item.inOrderNumber}</Link>,
                  sortingField: "inOrderNumber",
                },
                {
                  id: "client",
                  header: "Client",
                  cell: (item) => item.client,
                  sortingField: "client",
                },
                {
                  id: "eta",
                  header: "ETA",
                  cell: (item) => item.eta,
                  sortingField: "eta",
                },
                {
                  id: "lastBooking",
                  header: "Last Booking",
                  cell: (item) => item.lastBooking,
                  sortingField: "lastBooking",
                },
                {
                  id: "storage",
                  header: "Storage",
                  cell: (item) => item.storage,
                },
                {
                  id: "actions",
                  header: "Actions",
                  cell: () => (
                    <SpaceBetween size="xs" direction="horizontal">
                      <Button variant="icon" iconName="file" ariaLabel="View Order" />
                      <Button variant="icon" iconName="edit" ariaLabel="Edit" />
                    </SpaceBetween>
                  ),
                },
              ]}
              items={filteredItems}
              loadingText="Loading orders"
              empty={
                <Box textAlign="center" color="inherit">
                  <StatusIndicator type="info">
                    No orders found for this filter.
                  </StatusIndicator>
                </Box>
              }
              pagination={
                <Pagination
                  currentPageIndex={1}
                  pagesCount={1}
                  ariaLabels={{
                    nextPageLabel: "Next page",
                    previousPageLabel: "Previous page",
                    pageLabel: (pageIndex) => `Page ${pageIndex}`,
                  }}
                />
              }
            />
          </SpaceBetween>
        </Container>
      </SpaceBetween>
   </ContentLayout>
  );
}
