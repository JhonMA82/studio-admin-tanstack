import { LayoutDashboard, type LucideIcon, Palette, Users } from "lucide-react";

import type { FileRoutesByTo } from "@/routeTree.gen";

export type NavBadge = "new" | "updated" | "soon";

export type AppPath = keyof FileRoutesByTo;

export interface NavSubItem {
  id: string;
  title: string;
  url: AppPath;
  icon?: LucideIcon;
  badge?: NavBadge;
  disabled?: boolean;
  newTab?: boolean;
}

interface NavItemBase {
  id: string;
  title: string;
  icon?: LucideIcon;
  badge?: NavBadge;
  disabled?: boolean;
  newTab?: boolean;
}

export interface NavMainLinkItem extends NavItemBase {
  url: AppPath;
  subItems?: never;
}

export interface NavMainParentItem extends NavItemBase {
  subItems: NavSubItem[];
}

export type NavMainItem = NavMainLinkItem | NavMainParentItem;

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

// Clean starter navigation: only fundamental surfaces. Domain modules and
// on-demand capabilities (calendar, kanban, chat, ...) are added per app;
// the full canonical gallery lives in Studio Showcase (studio-design-system).
export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "General",
    items: [
      { id: "default", title: "Panel", url: "/dashboard/default", icon: LayoutDashboard },
      { id: "customers", title: "Clientes", url: "/dashboard/customers", icon: Users },
      { id: "theme-studio", title: "Theme Studio", url: "/dashboard/theme-studio", icon: Palette },
    ],
  },
];
