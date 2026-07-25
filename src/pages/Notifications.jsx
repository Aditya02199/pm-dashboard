import { useData } from '../context/DataContext'
import { Bell, CheckCheck } from 'lucide-react'
import './Notifications.css'

function Notifications() {
  const { notifications, markNotificationRead } = useData()

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div>
      <div className="notif-header">
        <div>
          <h2 className="page-title">Notifications</h2>
          <p className="page-subtitle">
            {unreadCount === 0 ? 'You\'re all caught up.' : `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`}
          </p>
        </div>
      </div>

      <div className="notif-list">
        {notifications.length === 0 ? (
          <p className="empty-state">No notifications yet.</p>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              className={`notif-row ${!n.read ? 'unread' : ''}`}
              onClick={() => !n.read && markNotificationRead(n.id)}
            >
              <span className="notif-icon">
                <Bell size={16} />
              </span>
              <div className="notif-body">
                <p className="notif-message">{n.message}</p>
                <span className="notif-time">{n.time}</span>
              </div>
              {!n.read && <span className="notif-dot" />}
              {n.read && <CheckCheck size={14} className="notif-read-icon" />}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Notifications