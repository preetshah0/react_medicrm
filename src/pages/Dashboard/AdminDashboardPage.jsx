import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Users } from "lucide-react";
import AdminSidebar from "../../components/Admin/AdminSidebar";
import AdminHeaderBar from "../../components/Admin/AdminHeaderBar";
import { adminPath } from "../../config/routes";

export default function AdminDashboardPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-[#f5f5f3]">
      <AdminSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((prev) => !prev)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeaderBar
          notificationCount={3}
          onNotificationClick={() => {}}
          breadcrumb={
            <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-stone-900 font-semibold">
                <Users className="h-3.5 w-3.5 text-stone-500" />
                <span>Dashboard</span>
              </span>
            </nav>
          }
        />

        <main className="flex-1 p-6">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-6">
            <h1 className="text-xl font-semibold text-stone-900">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-stone-500">
              Admin sidebar and header bar are mounted. Ready for dashboard content.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
