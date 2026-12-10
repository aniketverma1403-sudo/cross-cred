
import {
  LayoutDashboard,
  UserRound,
  Landmark,
  Files,
  ShieldCheck,
  ChartNoAxesCombined,
  Bell,
  Settings,
} from "lucide-react";

export const dashboardNav = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Profile",
    href: "/dashboard/profile",
    icon: UserRound,
  },
  {
    title: "Financial History",
    href: "/dashboard/financial-history",
    icon: Landmark,
  },
  {
    title: "Documents",
    href: "/dashboard/documents",
    icon: Files,
  },
  {
    title: "Verification",
    href: "/dashboard/verification",
    icon: ShieldCheck,
  },
  {
    title: "Assessment",
    href: "/dashboard/assessment",
    icon: ChartNoAxesCombined,
  },
];

export const accountNav = [
  {
    title: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];
