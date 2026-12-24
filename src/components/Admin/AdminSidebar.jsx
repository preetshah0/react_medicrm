import { Link, useLocation } from "react-router-dom";
import { PanelLeft, Plus } from "lucide-react";
import { ADMIN_DASHBOARD_NAV_ITEMS } from "../../pages/Dashboard/admin-dashboard-nav";
import SidebarProfileMenu from "../shared/SidebarProfileMenu";
import { adminPath } from "../../config/routes";

export default function AdminSidebar({ collapsed = false, onToggle }) {
  const { pathname } = useLocation();

  return (
    <aside
      data-collapsed={collapsed}
      className="sidebar-shell sidebar-shell--admin"
    >
      <div className="min-w-0">
        {/* Top Brand + Collapse Toggle */}
        <div className="flex items-center justify-between px-3.5 py-4 border-b border-stone-200/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={collapsed ? onToggle : undefined}
              aria-label={collapsed ? "Expand sidebar" : "MediCRM"}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-white ${
                collapsed ? "cursor-pointer hover:bg-stone-800" : "cursor-default"
              }`}
            >
              <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
            </button>
            <span
              className={`sidebar-label text-sm font-bold tracking-tight text-stone-900 ${
                collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
              }`}
            >
              MediCRM
            </span>
          </div>

          {onToggle && !collapsed && (
            <button
              type="button"
              onClick={onToggle}
              aria-label="Collapse sidebar"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-stone-500 hover:bg-stone-200/60 hover:text-stone-900 transition cursor-pointer"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="px-3 py-4 space-y-1 overflow-y-auto">
          {ADMIN_DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <div key={item.id}>
                <Link
                  to={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-stone-200/75 text-stone-900"
                      : "text-stone-600 hover:bg-stone-200/50 hover:text-stone-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span
                    className={`sidebar-label ${
                      collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>

                {!collapsed && item.children && (
                  <div className="ml-4 mt-1 space-y-0.5 border-l border-stone-200 pl-3">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      const isChildActive = pathname === child.href;
                      return (
                        <Link
                          key={child.id}
                          to={child.href}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                            isChildActive
                              ? "bg-stone-200/75 text-stone-900"
                              : "text-stone-500 hover:bg-stone-200/50 hover:text-stone-900"
                          }`}
                        >
                          <ChildIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>{child.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile */}
      <SidebarProfileMenu
        collapsed={collapsed}
        initials="SA"
        name="System Admin"
        subtitle="Super Admin"
        email="admin@medicrm.com"
        settingsPath={adminPath("/settings")}
        adminLoginPath={adminPath("/auth/login")}
        loginPath={adminPath("/auth/login")}
      />
    </aside>
  );
}

