import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useData } from '../context/DataContext'
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Bell,
  Sun,
  Moon,
  LogOut,
} from 'lucide-react'
import './Layout.css'

function Layout() {
  const { currentUser, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const { notifications } = useData()
  const unreadCount = notifications.filter(n => !n.read).length

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">Nexus</div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className="nav-link">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/projects" className="nav-link">
            <FolderKanban size={18} />
            <span>Projects</span>
          </NavLink>
          <NavLink to="/teams" className="nav-link">
            <Users size={18} />
            <span>Teams</span>
          </NavLink>
          <NavLink to="/analytics" className="nav-link">
            <BarChart3 size={18} />
            <span>Analytics</span>
          </NavLink>
          <NavLink to="/notifications" className="nav-link">
           <Bell size={18} />
           <span>Notifications</span>
            {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
           </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <span
              className="sidebar-avatar"
              style={{ backgroundColor: currentUser?.avatarColor }}
            >
              {currentUser?.name.charAt(0)}
            </span>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{currentUser?.name}</span>
              <span className="sidebar-user-role">{currentUser?.role}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div />
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout