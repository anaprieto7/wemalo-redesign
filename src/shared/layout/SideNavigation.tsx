"use client";

import SideNavigation, {
  SideNavigationProps,
} from "@cloudscape-design/components/side-navigation";
import { usePathname } from "next/navigation";

export function WemaloSideNavigation() {
  const pathname = usePathname();

  const navItems: SideNavigationProps["items"] = [
    // DASHBOARD
    { type: "link", text: "WEMALO WMS", href: "/" },

    // =========================
    // GOODS OUTGOING
    // =========================
    {
      type: "section",
      text: "Goods Outgoing",
      items: [
        // 1) Orders Out List
        {
          type: "link",
          text: "Orders Out List",
          href: "/goods-outgoing/orders-out-list",
        },

        // 2) Priority Processing
        {
          type: "expandable-link-group",
          text: "Priority Processing",
          href: "#",
          items: [
            {
              type: "link",
              text: "Fast Send",
              href: "/goods-outgoing/priority-processing/fast-send",
            },
            {
              type: "link",
              text: "Open Picking List",
              href: "/goods-outgoing/priority-processing/open-picking-list",
            },
            {
              type: "link",
              text: "Open Packing List",
              href: "/goods-outgoing/priority-processing/open-packing-list",
            },
          ],
        },

        // 3) Picking
        {
          type: "expandable-link-group",
          text: "Picking",
          href: "#",
          items: [
            {
              type: "link",
              text: "Generate Picking List",
              href: "/goods-outgoing/picking/generate-picking-list",
            },
            {
              type: "link",
              text: "Picking Overview",
              href: "/goods-outgoing/picking/overview",
            },
          ],
        },

        // 4) Packing
        {
          type: "expandable-link-group",
          text: "Packing",
          href: "#",
          items: [
            {
              type: "link",
              text: "P-Box Packing",
              href: "/goods-outgoing/packing/pbox-packing",
            },
            {
              type: "link",
              text: "P-Box Packing Fast",
              href: "/goods-outgoing/packing/pbox-packing-fast",
            },
            {
              type: "link",
              text: "Packing Overview",
              href: "/goods-outgoing/packing/packing-overview",
            },
          ],
        },

        // 5) Shipping & Dispatch
        {
          type: "expandable-link-group",
          text: "Shipping & Dispatch",
          href: "#",
          items: [
            {
              type: "link",
              text: "Prepared Parcels",
              href: "/goods-outgoing/shipping-dispatch/prepared-parcels",
            },
            {
              type: "link",
              text: "Dock Management",
              href: "/goods-outgoing/shipping-dispatch/dock-management",
            },
          ],
        },

        // 6) Way bill Orders
        {
          type: "link",
          text: "Way bill Orders",
          href: "/goods-outgoing/waybill-orders",
        },
      ],
    },

    // =========================
    // GOODS INCOMING
    // =========================
    {
      type: "section",
      text: "Goods Receipt",

      items: [
        {
          type: "link",
          text: "Orders IN",
          href: "/goods-receipt",
        },
        {
          type: "link",
          text: "Delivery orders",
          href: "/goods-receipt/delivery-orders",
        },
        {
          type: "link",
          text: "Delivery of stocks",
          href: "/goods-receipt/delivery-of-stocks",
        },
     
        {
          type: "link",
          text: "Scan order IN",
          href: "/goods-receipt/scan-order-in",
        },
        {
          type: "link",
          text: "Return shipment",
          href: "/goods-receipt/return-shipment",
        },
        {
          type: "link",
          text: "Return shipment Fast",
          href: "/goods-receipt/return-shipment-fast",
        },
        {
          type: "link",
          text: "Parcel inbound",
          href: "/goods-receipt/parcel-inbound",
        },
      ],
    },

    // =========================
    // WAREHOUSE MANAGEMENT
    // =========================
    {
      type: "section",
      text: "Warehouse management",
      items: [
        {
          type: "link",
          text: "Stock transfer orders",
          href: "/warehouse/stock-transfer-orders",
        },
        {
          type: "link",
          text: "Stock transfer",
          href: "/warehouse/stock-transfer",
        },
        {
          type: "link",
          text: "Refurbishment",
          href: "/warehouse/refurbishment",
        },
        {
          type: "link",
          text: "Inventory orders",
          href: "/warehouse/inventory-orders",
        },
        {
          type: "link",
          text: "Stock overview",
          href: "/warehouse/stock-overview",
        },
      ],
    },

    // =========================
    // MASTER DATA
    // =========================
    {
      type: "section",
      text: "Master data",
      items: [
        {
          type: "link",
          text: "User management",
          href: "/master-data/user-management",
        },
        {
          type: "link",
          text: "Storage master data",
          href: "/master-data/storage",
        },
        {
          type: "link",
          text: "Customer master data",
          href: "/master-data/customers",
        },
        {
          type: "link",
          text: "Form master data",
          href: "/master-data/forms",
        },
        {
          type: "link",
          text: "Product master data",
          href: "/master-data/products",
        },
      ],
    },

    // =========================
    // CONFIG
    // =========================
    {
      type: "section",
      text: "Config",
      items: [
        {
          type: "link",
          text: "Dispatcher profiles",
          href: "/config/dispatcher-profiles",
        },
        {
          type: "link",
          text: "Packaging material",
          href: "/config/packaging-material",
        },
        {
          type: "link",
          text: "Data exchange",
          href: "/config/data-exchange",
        },
        {
          type: "link",
          text: "New service",
          href: "/config/services/new",
        },
        {
          type: "link",
          text: "Allocate services",
          href: "/config/services/allocate",
        },
        {
          type: "link",
          text: "Edit services",
          href: "/config/services/edit",
        },
      ],
    },

    // =========================
    // REPORTS
    // =========================
    {
      type: "section",
      text: "Reports",
      items: [
        {
          type: "link",
          text: "Bin status",
          href: "/reports/bin-status",
        },
        {
          type: "link",
          text: "Booking report",
          href: "/reports/booking-report",
        },
        {
          type: "link",
          text: "Stock movements",
          href: "/reports/stock-movements",
        },
        {
          type: "link",
          text: "Services report",
          href: "/reports/services-report",
        },
        {
          type: "link",
          text: "Warehouse report",
          href: "/reports/warehouse-report",
        },
        {
          type: "link",
          text: "Auto reports",
          href: "/reports/auto-reports",
        },
        {
          type: "link",
          text: "Serial numbers",
          href: "/reports/serial-numbers",
        },
      ],
    },
  ];

  return <SideNavigation items={navItems} activeHref={pathname || "/"} />;
}
