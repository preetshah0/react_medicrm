import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronsUpDown, LogOut, Settings, Shield } from "lucide-react";
import { adminPath, orgPath } from "../../config/routes";

export default function SidebarProfileMenu({
  collapsed = false,
  initials = "EV",
  name = "Dr. Elena Voss",
  subtitle = "Cardiology · Attending",
  email = "elena.voss@medicrm.com",
  settingsPath = orgPath("/settings"),
  adminLoginPath = adminPath("/auth/login"),
  loginPath = orgPath("/login"),
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleNavigate = (path) => {
    setOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("medicrm_token");
    setOpen(false);
    navigate(loginPath);
  };

  return (
    <div ref={menuRef} className="relative p-3 border-t border-slate-100">
      {open && (
        <div
          className={`absolute z-50 w-56 rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden ${
            collapsed ? "left-full bottom-3 ml-2" : "bottom-full left-3 right-3 mb-2 w-auto"
          }`}
        >
          {/* User Info Header */}
          <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-slate-100">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0b4da2] text-xs font-bold text-white">
              {initials}
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-xs font-semibold text-slate-900">{name}</div>
              <div className="truncate text-[11px] text-slate-500">{email}</div>
            </div>
          </div>

          {/* Menu Actions */}
          <div className="py-1.5 border-b border-slate-100">
            <button
              type="button"
              onClick={() => handleNavigate(settingsPath)}
              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Settings className="h-4 w-4 text-slate-400" />
              Settings
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(adminLoginPath)}
              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Shield className="h-4 w-4 text-slate-400" />
              Admin Panel
            </button>
          </div>

          {/* Log out */}
          <div className="py-1.5">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center rounded-xl transition cursor-pointer ${
          collapsed
            ? "justify-center p-1 hover:opacity-90"
            : "justify-between border border-slate-200/80 bg-slate-50/70 p-2.5 hover:bg-slate-100/70"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0b4da2] text-xs font-bold text-white">
            {initials}
          </div>
          <div
            className={`sidebar-label text-left leading-tight ${
              collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            }`}
          >
            <div className="text-xs font-semibold text-slate-900">{name}</div>
            <div className="text-[11px] text-slate-500">{subtitle}</div>
          </div>
        </div>
        <ChevronsUpDown
          className={`sidebar-label h-4 w-4 shrink-0 text-slate-400 ${
            collapsed ? "w-0 opacity-0" : "opacity-100"
          }`}
        />
      </button>
    </div>
  );
}

