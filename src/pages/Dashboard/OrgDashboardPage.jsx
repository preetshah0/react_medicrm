import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import OrgSidebar from "../../components/Organization/OrgSidebar";
import HeaderBar from "../../components/shared/HeaderBar";

const stats = [
  { label: "Active Patients", value: "1,284", meta: "+12 this week · Load: Normal" },
  { label: "Today's Appointments", value: "86", meta: "8 Pending · 78 confirmed" },
  { label: "Bed Occupancy", value: "78%", meta: "182 / 234 Beds · +2.1%" },
  { label: "Revenue (MTD)", value: "$428K", meta: "+$24K vs last month · Target: 92%" },
];

export default function OrgDashboardPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-[#f6f8fc]">
      <OrgSidebar collapsed={sidebarCollapsed} />

      <div className="flex flex-1 flex-col min-w-0">
        <HeaderBar
          breadcrumb={
            <nav
              aria-label="Breadcrumbs"
              className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400"
            >
              <Link to="/" className="hover:text-slate-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-300 shrink-0" aria-hidden="true" />
              <span className="text-slate-600">Dashboard</span>
            </nav>
          }
          title="Clinical Dashboard"
          aiLabel="MediCRM AI"
          notificationCount={3}
          onSearchChange={() => {}}
          onNotificationClick={() => {}}
          onSupportClick={() => {}}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-slate-600">{stat.label}</div>
                <div className="mt-3 text-xs text-slate-400">{stat.meta}</div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
