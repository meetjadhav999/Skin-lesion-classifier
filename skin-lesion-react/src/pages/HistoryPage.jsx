import { useEffect, useState } from 'react'
import HistoryTable from '../components/history/HistoryTable.jsx'
import { useApp } from '../context/AppContext.jsx'
import { fetchHistory } from '../utils/api.js'

export default function HistoryPage() {
  const { isLoggedIn, token, openAuth, showToast } = useApp()
  const [scans, setScans] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isLoggedIn) return
    let cancelled = false

    setLoading(true)
    setError('')
    fetchHistory(token)
      .then((data) => { if (!cancelled) setScans(data) })
      .catch((err) => { if (!cancelled) setError(err.message || 'Could not load history.') })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [isLoggedIn, token])

  function handleExport() {
    const header = ['Date', 'Prediction', 'Confidence', 'Risk']
    const rows = scans.map((s) => [s.created_at, s.prediction, `${s.confidence_pct}%`, s.risk])
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'Skin Lesion-history.csv'
    a.click()
    URL.revokeObjectURL(a.href)
    showToast('History CSV exported.')
  }

  return (
    <section id="history" className="page active">
      <div className="wrap section-pad page-inner">
        <div className="section-head reveal">
          <div className="kicker">RECORDS</div>
          <h2>Scan history</h2>
          <p>Review your previous predictions and risk levels in one place.</p>
        </div>

        {!isLoggedIn && (
          <div className="login-notice reveal">
            Log in to see your scan history.{' '}
            <button className="text-btn" onClick={() => openAuth('login')}>Log in</button> or{' '}
            <button className="text-btn" onClick={() => openAuth('signup')}>sign up</button>.
          </div>
        )}

        {isLoggedIn && (
          <div className="table-card reveal">
            <div className="table-toolbar">
              <strong>Recent scans</strong>
              <button className="text-btn" onClick={handleExport} disabled={scans.length === 0}>
                Export CSV
              </button>
            </div>
            <div className="table-scroll">
              {loading && <p className="table-status">Loading your history…</p>}
              {error && <p className="table-status table-status-error">{error}</p>}
              {!loading && !error && scans.length === 0 && (
                <p className="table-status">No scans yet — upload an image to get started.</p>
              )}
              {!loading && !error && scans.length > 0 && <HistoryTable scans={scans} />}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
