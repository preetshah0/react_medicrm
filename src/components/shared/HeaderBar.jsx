import { PanelLeft, Sparkles } from "lucide-react";
import SearchBar from "./SearchBar";
import NotificationBell from "./NotificationBell";
import ContactSupportButton from "./ContactSupportButton";

export default function HeaderBar({
  breadcrumb,
  title,
  notificationCount = 0,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  aiLabel,
  onAiClick,
  onNotificationClick,
  onSupportClick,
  onToggleSidebar,
  actions,
}) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-200/80 bg-white px-5 py-2.5">
      <div className="flex items-center gap-2.5">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#0b4da2] transition cursor-pointer"
          >
            <PanelLeft className="h-4 w-4" />
          </button>
        )}
        <div>
          {breadcrumb}
          {title && <h1 className="text-lg font-bold leading-tight text-slate-900">{title}</h1>}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {onSearchChange !== undefined && (
          <SearchBar
            value={searchValue}
            onChange={onSearchChange}
            placeholder={searchPlaceholder}
          />
        )}

        {aiLabel && (
          <button
            type="button"
            onClick={onAiClick}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b4da2] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#093e85] transition cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {aiLabel}
          </button>
        )}

        {actions}

        {onNotificationClick !== undefined && (
          <NotificationBell count={notificationCount} onClick={onNotificationClick} />
        )}

        {onSupportClick !== undefined && <ContactSupportButton onClick={onSupportClick} />}
      </div>
    </header>
  );
}
