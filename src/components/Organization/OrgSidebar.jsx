import { Link, useLocation } from "react-router-dom";
import { Plus } from "lucide-react";
import { ORG_DASHBOARD_NAV_GROUPS } from "../../pages/Dashboard/org-dashboard-nav";
import SidebarProfileMenu from "../shared/SidebarProfileMenu";

export default function OrgSidebar({ collapsed = false }) {
  const { pathname } = useLocation();

  return (
    <aside
      data-collapsed={collapsed}
      className="sidebar-shell sidebar-shell--org"
    >
      <div className="min-w-0">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 px-4 py-5 border-b border-slate-100">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0b4da2] text-white shadow-sm">
            <Plus className="h-5 w-5 stroke-[2.5]" />
          </div>
          <div
            className={`sidebar-label leading-tight ${
              collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            }`}
          >
            <div className="text-base font-bold tracking-tight text-slate-900">MediCRM</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Clinical OS
            </div>
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="px-3 py-4 space-y-5 overflow-y-auto">
          {ORG_DASHBOARD_NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div
                className={`sidebar-label px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 ${
                  collapsed ? "h-0 mb-0 opacity-0" : "h-4 opacity-100"
                }`}
              >
                {group.label}
              </div>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.href}
                        title={collapsed ? item.label : undefined}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-blue-50 text-[#0b4da2]"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span
                            className={`sidebar-label ${
                              collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        {item.badge != null && (
                          <span
                            className={`sidebar-label inline-flex h-5 items-center justify-center rounded-full text-[11px] font-semibold text-white ${
                              item.badgeColor === "red" ? "bg-rose-500" : "bg-[#0b4da2]"
                            } ${collapsed ? "w-0 px-0 opacity-0" : "min-w-5 px-1.5 opacity-100"}`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom User Profile */}
      <SidebarProfileMenu collapsed={collapsed} />
    </aside>
  );
}
