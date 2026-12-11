import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../utils/auth'

function Sidebar() {

  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => {
    setIsOpen(false)
  }

  const handleLogout = () => {
  closeMenu()
  logout(navigate)
}

  useEffect(() => {

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [])

  const menuItems = [
    { path: '/dashboard', label: '▦ Dashboard' },
    { path: '/profile', label: '👤 My Profile' },
    { path: '/career', label: '🎯 Career Goals' },
    { path: '/assessment', label: '📝 Skill Assessment' },
    { path: '/skillgaps', label: '📊 Skill Gaps' },
    { path: '/roadmap', label: '🗺️ Learning Roadmap' },
    { path: '/progress', label: '📈 My Progress' }
  ]

  return (

    <>

      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="skillmirror-sidebar"
        aria-label="Toggle navigation menu"
      >

        <span>SkillMirror</span>

        <span>{isOpen ? '✕' : '☰'}</span>

      </button>

      {isOpen && (

        <div
          className="sidebar-overlay"
          onClick={closeMenu}
          aria-hidden="true"
        />

      )}

      <aside
        id="skillmirror-sidebar"
        className={`sidebar responsive-sidebar ${
          isOpen ? 'open' : ''
        }`}
      >

        <h2>SkillMirror</h2>

        <nav className="sidebar-menu">

          {menuItems.map(item => (

            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? 'active' : ''
              }
            >

              {item.label}

            </NavLink>

          ))}

          <NavLink
            to="/login"
            className="logout"
            onClick={(event) => {
              event.preventDefault()
              handleLogout()
            }}
          >

            ↪ Logout

          </NavLink>

        </nav>

      </aside>

    </>

  )

}

export default Sidebar