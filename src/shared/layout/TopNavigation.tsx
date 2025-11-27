"use client";

import TopNavigation, {
  TopNavigationProps,
} from "@cloudscape-design/components/top-navigation";

const identity: TopNavigationProps["identity"] = {
  href: "/",
  title: "",
  logo: {
    src: "/wemalo-logo.png", // luego lo cambias por tu logo real
    alt: "WEMALO Warehouse Management System",
  },
};

const utilities: TopNavigationProps["utilities"] = [
  {
    type: "button",
    text: "Help Center",
    href: "https://example.com/help", // placeholder
    external: true,
    externalIconAriaLabel: " (opens in a new tab)",
  },
  {
    type: "button",
    iconName: "notification",
    title: "Notifications",
    ariaLabel: "Notifications",
    badge: true,
    disableUtilityCollapse: false,
  },
  {
    type: "menu-dropdown",
    iconName: "settings",
    ariaLabel: "Settings",
    title: "Settings",
    items: [
      { id: "settings-org", text: "Organizational settings" },
      { id: "settings-project", text: "Project settings" },
    ],
  },
  {
    type: "menu-dropdown",
    text: "Stefan Franken", // luego lo conectamos con el usuario real
    description: "user@example.com",
    iconName: "user-profile",
    items: [
      { id: "profile", text: "Profile" },
      { id: "preferences", text: "Preferences" },
      { id: "security", text: "Security" },
      {
        id: "support-group",
        text: "Support",
        items: [
          {
            id: "documentation",
            text: "Documentation",
            href: "#",
            external: true,
            externalIconAriaLabel: " (opens in new tab)",
          },
          { id: "support", text: "Support" },
          {
            id: "feedback",
            text: "Feedback",
            href: "#",
            external: true,
            externalIconAriaLabel: " (opens in new tab)",
          },
        ],
      },
      { id: "signout", text: "Sign out" },
    ],
  },
];

export function WemaloTopNavigation() {
  return <TopNavigation identity={identity} utilities={utilities} />;
}
