import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || 'U'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header-search">
        <input
          className="header-search-input"
          placeholder="Search…"
          type="search"
        />
      </div>

      <div className="header-actions">
        <div className="header-user" onClick={() => setShowMenu(v => !v)} style={{ position: 'relative' }}>
          <div className="user-avatar">{initials}</div>
          <div>
            <div className="header-user-name">{user?.name || user?.email}</div>
            <div className="header-user-role">{user?.role}</div>
          </div>
          {showMenu && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: 4,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              minWidth: 160,
              zIndex: 50,
              overflow: 'hidden'
            }}>
              <button
                onClick={handleLogout}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '10px 16px',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  fontSize: 13,
                  color: 'var(--red)',
                  cursor: 'pointer'
                }}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
