import { useRef, useState } from 'react'
import UploadZone from '../components/upload/UploadZone.jsx'
import PhotoTips from '../components/upload/PhotoTips.jsx'
import ResultPanel from '../components/upload/ResultPanel.jsx'
import ExplainPanel from '../components/upload/ExplainPanel.jsx'
import { useApp } from '../context/AppContext.jsx'
import { predictImage } from '../utils/api.js'

export default function UploadPage() {
  const { isLoggedIn, token, openAuth, showToast, logout } = useApp()
  const [previewUrl, setPreviewUrl] = useState(null)
  const [status, setStatus] = useState(null) // null | 'analyzing' | 'done' | 'error'
  const [result, setResult] = useState(null) // backend response
  const [fileName, setFileName] = useState('')
  const [heatVisible, setHeatVisible] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const resultRef = useRef(null)

  function handleSessionExpired() {
    logout()
    showToast('Your session expired — please log in again.')
    openAuth('login')
  }

  async function handleFileSelected(file) {
    if (!isLoggedIn) {
      showToast('Log in to analyze an image — your scans are saved to your history.')
      openAuth('login')
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setFileName(file.name)
    setStatus('analyzing')
    setHeatVisible(false)
    setResult(null)
    setErrorMessage('')

    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })

    try {
      const prediction = await predictImage(file, token)
      setResult(prediction)
      setStatus('done')
      setHeatVisible(true)
    } catch (err) {
      if (err.status === 401) {
        handleSessionExpired()
        setStatus(null)
        return
      }
      setStatus('error')
      setErrorMessage(err.message || 'Something went wrong while analyzing the image.')
      showToast('Prediction failed — see details below.')
    }
  }

  return (
    <section id="upload" className="page active">
      <div className="wrap section-pad page-inner">
        <div className="section-head reveal">
          <div className="kicker">ANALYSIS</div>
          <h2>Upload a skin lesion image</h2>
          <p>Use a clear, well-lit close-up JPG or PNG. This runs your trained model with Grad-CAM explainability via the Django backend.</p>
        </div>

        {!isLoggedIn && (
          <div className="login-notice reveal">
            You need to be logged in to analyze an image and save it to your history.{' '}
            <button className="text-btn" onClick={() => openAuth('login')}>Log in</button> or{' '}
            <button className="text-btn" onClick={() => openAuth('signup')}>sign up</button>.
          </div>
        )}

        <div className="analysis-layout">
          <UploadZone onFileSelected={handleFileSelected} />
          <PhotoTips />
        </div>

        {status && (
          <div ref={resultRef}>
            <ResultPanel
              previewUrl={previewUrl}
              status={status}
              result={result}
              fileName={fileName}
              heatVisible={heatVisible}
              errorMessage={errorMessage}
              onToggleHeat={() => setHeatVisible((v) => !v)}
            />
            {status === 'done' && result && (
              <ExplainPanel
                key={previewUrl}
                result={result}
                token={token}
                onUnauthorized={handleSessionExpired}
              />
            )}
          </div>
        )}
      </div>
    </section>
  )
}
