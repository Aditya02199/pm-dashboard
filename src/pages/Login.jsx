import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { users } from '../data/mockData'
import './Login.css'

function Login() {
  const { login } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  function handleLogin(userId) {
    login(userId)
    navigate('/')
  }

  return (
    <div className="login-page">
      <button className="theme-toggle-corner" onClick={toggleTheme}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <div className="login-card">
        <h1 className="login-title">Nexus</h1>
        <p className="login-subtitle">Enterprise Project Management</p>

        <p className="login-instruction">Choose a role to sign in as:</p>

        <div className="user-list">
          {users.map(user => (
            <button
              key={user.id}
              className="user-option"
              onClick={() => handleLogin(user.id)}
            >
              <span
                className="user-avatar"
                style={{ backgroundColor: user.avatarColor }}
              >
                {user.name.charAt(0)}
              </span>
              <span className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Login