import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { loginUser, registerUser } from '../../utils/api.js'
import logoMark from '../../assets/logo-mark.svg'

export default function AuthModal() {
  const { authOpen, authMode, openAuth, closeAuth, saveAuth, showToast } = useApp()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isSignup = authMode === 'signup'

  // Start with a clean form (and no stale error) whenever the modal opens or switches mode.
  useEffect(() => {
    if (authOpen) {
      setUsername('')
      setEmail('')
      setPassword('')
      setError('')
      setSubmitting(false)
    }
  }, [authOpen, authMode])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') closeAuth()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [closeAuth])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const data = isSignup
        ? await registerUser(username.trim(), email.trim(), password)
        : await loginUser(username.trim(), password)
      saveAuth(data)
      closeAuth()
      showToast(isSignup ? `Account created. Welcome, ${data.username}!` : `Welcome back, ${data.username}!`)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) closeAuth()
  }

  return (
    <div
      className={`overlay${authOpen ? ' show' : ''}`}
      aria-hidden={!authOpen}
      onClick={handleOverlayClick}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="authTitle">
        <button className="close-x" aria-label="Close" onClick={closeAuth}>×</button>
        <div className="modal-logo"><img src={logoMark} alt="" /></div>
        <h3 id="authTitle">{isSignup ? 'Create your account' : 'Log in'}</h3>
        <p id="authSub">
          {isSignup
            ? 'Start tracking your skin scans with Skin Lesion.'
            : 'Welcome back to Skin Lesion.'}
        </p>
        <form id="authForm" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              type="text"
              placeholder="yourname"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
          {isSignup && (
            <label>
              Email address
              <input
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          )}
          <label>
            Password
            <input
              type="password"
              placeholder="••••••••"
              minLength={6}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="btn btn-primary full" type="submit" disabled={submitting}>
            {submitting ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
          </button>
        </form>
        <div className="switchline">
          {isSignup ? (
            <>Already have an account? <button type="button" onClick={() => openAuth('login')}>Log in</button></>
          ) : (
            <>No account? <button type="button" onClick={() => openAuth('signup')}>Sign up</button></>
          )}
        </div>
      </div>
    </div>
  )
}
