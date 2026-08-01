import type { SidebarConfig } from "../src/types";

export const sidebarConfig: SidebarConfig = {
  header: {
    title: "Grand falcon",
  },
  sections: [
    {
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          href: "/",
          icon: "sidebar-dashboard",
        },
        {
          id: "property",
          label: "Property",
          href: "/property",
          icon: "sidebar-property",
        },
        {
          id: "tenant",
          label: "Tenanat",
          href: "/tenant",
          icon: "sidebar-tenant",
        },
        {
          id: "contract",
          label: "Contract",
          href: "/contract",
          icon: "sidebar-contract",
        },
        {
          id: "payment",
          label: "Payment",
          href: "/payment",
          icon: "sidebar-payment",
        },
        {
          id: "expense",
          label: "Expense",
          href: "/expense",
          icon: "sidebar-expense",
        },
        // {
        //   id: "Report",
        //   label: "Reports",
        //   href: "/report",
        //   icon: "bar-chart-2",
        // },
        {
          id: "settings",
          label: "General",
          href: "/settings",
          icon: "settings",
        },
      ],
    },
    //   {
    //     id: "analytics",
    //     title: "ANALYTICS",
    //     collapsible: true,
    //     defaultExpanded: true,
    //     items: [
    //       {
    //         id: "dashboard",
    //         label: "Dashboard",
    //         href: "/dashboard",
    //         icon: LayoutDashboard,
    //       },
    //       {
    //         id: "reports",
    //         label: "Reports",
    //         href: "/reports",
    //         icon: FileText,
    //       },
    //       {
    //         id: "real-time",
    //         label: "Real-time",
    //         href: "/real-time",
    //         icon: Activity,
    //         badge: {
    //           content: "Live",
    //           variant: "live",
    //         },
    //       },
    //     ],
    //   },
    //   {
    //     id: "content",
    //     title: "CONTENT",
    //     collapsible: true,
    //     defaultExpanded: true,
    //     items: [
    //       {
    //         id: "guides",
    //         label: "Guides",
    //         href: "/guides",
    //         icon: BookOpen,
    //         count: 156,
    //       },
    //       {
    //         id: "templates",
    //         label: "Templates",
    //         href: "/templates",
    //         icon: Layout,
    //       },
    //       {
    //         id: "media",
    //         label: "Media",
    //         href: "/media",
    //         icon: Image,
    //       },
    //     ],
    //   },
    //   {
    //     id: "customization",
    //     title: "CUSTOMIZATION",
    //     collapsible: true,
    //     defaultExpanded: true,
    //     items: [
    //       {
    //         id: "themes",
    //         label: "Themes",
    //         href: "/themes",
    //         icon: Palette,
    //       },
    //       {
    //         id: "settings",
    //         label: "Settings",
    //         href: "/settings",
    //         icon: Settings,
    //       },
    //     ],
    //   },
  ],
  footer: {
    name: "John Doe",
    email: "john@example.com",
    avatar:
      "https://ui-avatars.com/api/?name=John+Doe&background=1e293b&color=fff",
  },
};
