import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import logoMark from '../../assets/logo-mark.svg'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'upload', label: 'Upload' },
  { id: 'history', label: 'History' },
]

export default function Header() {
  const { page, navigate, openAuth, isLoggedIn, username, logout, showToast } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleNav(id) {
    navigate(id)
    setMenuOpen(false)
  }

  function handleLogout() {
    logout()
    setMenuOpen(false)
    showToast('Logged out.')
    navigate('home')
  }

  return (
    <header className="site-header">
      <nav className="nav wrap">
        <button className="brand" type="button" onClick={() => handleNav('home')} aria-label="Go to home">
          <img src={logoMark} alt="" />
          <span>Skin Lesion</span>
        </button>

        <div className="navlinks" id="navLinks">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? 'active' : ''}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          {isLoggedIn ? (
            <>
              <span className="user-chip desktop-auth">Hi, {username}</span>
              <button className="text-btn desktop-auth" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <button className="text-btn desktop-auth" onClick={() => openAuth('login')}>Log in</button>
              <button className="btn btn-primary btn-sm desktop-auth" onClick={() => openAuth('signup')}>Sign up</button>
            </>
          )}
          <button
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
      </nav>

      <div className={`mobile-panel${menuOpen ? ' open' : ''}`} id="mobilePanel">
        {NAV_ITEMS.map((item) => (
          <button key={item.id} onClick={() => handleNav(item.id)}>
            {item.label}
          </button>
        ))}
        <div className="mobile-auth">
          {isLoggedIn ? (
            <>
              <span className="user-chip">Hi, {username}</span>
              <button className="btn btn-light btn-sm" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <button className="text-btn" onClick={() => openAuth('login')}>Log in</button>
              <button className="btn btn-primary btn-sm" onClick={() => openAuth('signup')}>Sign up</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
