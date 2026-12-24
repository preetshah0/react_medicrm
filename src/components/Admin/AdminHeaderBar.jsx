import NotificationBell from "../shared/NotificationBell";

//PROPS
export default function AdminHeaderBar({
  breadcrumb,
  actions,
  notificationCount = 0,
  onNotificationClick,
}) {
  return (
    <header className="admin-header-bar">
      <div className="admin-header-breadcrumb">
        {breadcrumb}
      </div>

      <div className="flex items-center gap-2">
        {actions}
        {onNotificationClick !== undefined && (
          <NotificationBell count={notificationCount} onClick={onNotificationClick} />
        )}
      </div>
    </header>
  );
}

