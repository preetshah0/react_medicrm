import {
  Activity,
  Bell,
  Calendar,
  ClipboardList,
  CreditCard,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Settings,
  Stethoscope,
  Users,
} from "lucide-react";
import {
  ORG_DASHBOARD_TAB_IDS,
  isOrgDashboardTabId,
  orgDashboardSectionPath,
} from "../../utils/org-dashboard-routes";

export { ORG_DASHBOARD_TAB_IDS, isOrgDashboardTabId };

export const ORG_DASHBOARD_NAV_GROUPS = [
  {
    label: "CLINICAL",
    items: [
      { id: "dashboard", label: "Dashboard", href: orgDashboardSectionPath("dashboard"), icon: LayoutDashboard },
      { id: "patients", label: "Patients", href: orgDashboardSectionPath("patients"), icon: Users },
      { id: "medical-records", label: "Medical Records", href: orgDashboardSectionPath("medical-records"), icon: FileText },
      { id: "appointments", label: "Appointments", href: orgDashboardSectionPath("appointments"), icon: Calendar, badge: 8, badgeColor: "blue" },
      { id: "clinical-notes", label: "Clinical Notes", href: orgDashboardSectionPath("clinical-notes"), icon: ClipboardList },
      { id: "prescriptions", label: "Prescriptions", href: orgDashboardSectionPath("prescriptions"), icon: Pill },
      { id: "laboratory", label: "Laboratory", href: orgDashboardSectionPath("laboratory"), icon: FlaskConical, badge: 3, badgeColor: "red" },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { id: "doctors-staff", label: "Doctors & Staff", href: orgDashboardSectionPath("staff"), icon: Stethoscope },
      { id: "billing", label: "Billing", href: orgDashboardSectionPath("billing"), icon: CreditCard },
      { id: "pharmacy", label: "Pharmacy", href: orgDashboardSectionPath("pharmacy"), icon: Activity },
      { id: "reports", label: "Reports", href: orgDashboardSectionPath("reports"), icon: FileText },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { id: "notifications", label: "Notifications", href: orgDashboardSectionPath("notifications"), icon: Bell, badge: 5, badgeColor: "blue" },
      { id: "settings", label: "Settings", href: orgDashboardSectionPath("settings"), icon: Settings },
    ],
  },
];

