import { createContext, useCallback, useContext, useRef, useState } from 'react'

const AppContext = createContext(null)

const AUTH_STORAGE_KEY = 'skinLesionAuth'

function loadStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AppProvider({ children }) {
  const [page, setPage] = useState('home')
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [auth, setAuth] = useState(loadStoredAuth) // { token, username } | null
  const toastTimer = useRef(null)

  const navigate = useCallback((id) => {
    setPage(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const showToast = useCallback((message) => {
    setToastMessage(message)
    setToastVisible(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600)
  }, [])

  const openAuth = useCallback((mode) => {
    setAuthMode(mode)
    setAuthOpen(true)
  }, [])

  const closeAuth = useCallback(() => setAuthOpen(false), [])

  // Called after a successful login/register with the backend's { token, username }.
  const saveAuth = useCallback((data) => {
    const next = { token: data.token, username: data.username }
    setAuth(next)
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // storage unavailable (e.g. private mode) -- login still works for this session
    }
  }, [])

  const logout = useCallback(() => {
    setAuth(null)
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [])

  const value = {
    page,
    navigate,
    toastMessage,
    toastVisible,
    showToast,
    authOpen,
    authMode,
    openAuth,
    closeAuth,
    token: auth?.token ?? null,
    username: auth?.username ?? null,
    isLoggedIn: Boolean(auth?.token),
    saveAuth,
    logout,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within an AppProvider')
  return ctx
}
