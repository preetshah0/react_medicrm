import {
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  LayoutDashboard,
  LayoutGrid,
  Settings,
  Users,
  XCircle,
} from "lucide-react";
import { adminPath } from "../../config/routes";

export const ADMIN_DASHBOARD_NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", href: adminPath("/dashboard"), icon: LayoutDashboard },
  {
    id: "organizations",
    label: "Organizations",
    href: adminPath("/organizations"),
    icon: Building2,
    children: [
      { id: "org-active", label: "Active", href: adminPath("/organizations/active"), icon: CheckCircle2 },
      { id: "org-pending", label: "Pending", href: adminPath("/organizations/pending"), icon: Clock },
      { id: "org-suspended", label: "Suspended", href: adminPath("/organizations/suspended"), icon: XCircle },
    ],
  },
  { id: "users", label: "Users & Doctors", href: adminPath("/users"), icon: Users },
  { id: "billing", label: "Billing & Plans", href: adminPath("/billing"), icon: CreditCard },
  { id: "directory", label: "Directory", href: adminPath("/directory"), icon: LayoutGrid },
  { id: "settings", label: "Settings", href: adminPath("/settings"), icon: Settings },
];

