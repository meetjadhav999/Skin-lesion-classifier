import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { downloadReport } from '../../utils/downloadReport.js'

export default function ResultPanel({ previewUrl, status, result, fileName, heatVisible, errorMessage, onToggleHeat }) {
  const { showToast } = useApp()
  const [fillWidth, setFillWidth] = useState('0%')

  useEffect(() => {
    if (status === 'done' && result) {
      const raf = requestAnimationFrame(() => setFillWidth(`${result.confidence_pct}%`))
      return () => cancelAnimationFrame(raf)
    }
    setFillWidth('0%')
  }, [status, result])

  function handleDownload() {
    downloadReport(result, fileName)
    showToast('Report downloaded.')
  }

  const displayedImage = heatVisible && result ? result.heatmap_base64 : previewUrl

  return (
    <div className="result-panel">
      <div className="result-media">
        <img id="thumbImg" className="thumb" alt="Uploaded preview" src={displayedImage} />
      </div>

      <div className="result-box">
        {status === 'analyzing' && (
          <div className="analyzing-state">
            <div className="loader"></div>
            <h3>Analyzing image…</h3>
            <p>Running classification and Grad-CAM explainability on the backend.</p>
          </div>
        )}

        {status === 'error' && (
          <div className="analyzing-state">
            <h3>Couldn't analyze this image</h3>
            <p>{errorMessage}</p>
          </div>
        )}

        {status === 'done' && result && (
          <>
            <span className="prediction-badge">AI PREDICTION • {result.risk.toUpperCase()} RISK</span>
            <h3 className="prediction-title">{result.prediction}</h3>
            <div className="confidence-row">
              <span>Confidence score</span>
              <strong>{result.confidence_pct}%</strong>
            </div>
            <div className="conf-bar">
              <div className="conf-fill" style={{ width: fillWidth }}></div>
            </div>
            <p className="result-note">{result.note}</p>

            <details className="class-probabilities">
              <summary>Full probability breakdown</summary>
              <ul>
                {Object.entries(result.class_probabilities)
                  .sort((a, b) => b[1] - a[1])
                  .map(([name, pct]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span>{pct}%</span>
                    </li>
                  ))}
              </ul>
            </details>

            <div className="disclaimer">
              <strong>Important:</strong> This prediction comes from a model trained for academic purposes. It is not a medical diagnosis.
            </div>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={handleDownload}>Download report</button>
              <button className="btn btn-light" onClick={onToggleHeat}>
                {heatVisible ? 'Show original image' : 'Show Grad-CAM heatmap'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
