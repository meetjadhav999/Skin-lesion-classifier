import { useEffect, useRef, useState } from 'react'

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8000'
const EXPLAIN_URL = `${API_BASE_URL}/api/explain/`

function readPrediction(result) {
  if (!result) return null
  return {
    label: result.prediction ?? result.label ?? result.predicted_class ?? result.class_name ?? '',
    risk: String(result.risk ?? '').toLowerCase(),
    confidence: result.confidence_pct ?? result.confidence ?? null,
    probabilities: result.class_probabilities ?? result.probabilities ?? null,
  }
}

async function fetchExplanation(prediction, token, signal) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Token ${token}`

  let res
  try {
    res = await fetch(EXPLAIN_URL, {
      method: 'POST',
      signal,
      headers,
      body: JSON.stringify(prediction),
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error(`Could not reach the Django server at ${API_BASE_URL}.`)
  }

  let body = null
  try {
    body = await res.json()
  } catch {
    // Leave body null if the response isn't JSON.
  }

  if (!res.ok) {
    const message = body?.detail || body?.error || 'Could not load the explanation.'
    const err = new Error(message)
    err.status = res.status
    throw err
  }
  return body
}

const URGENCY_LABEL = {
  high: 'See a doctor soon',
  medium: 'Book a check-up',
  low: 'Lower urgency',
}

function ListBlock({ title, items, tone }) {
  if (!Array.isArray(items) || !items.length) return null
  return (
    <div className={`explain-block ${tone ? `explain-block-${tone}` : ''}`}>
      <h4>{title}</h4>
      <ul>
        {items.map((item, i) => <li key={`${title}-${i}`}>{item}</li>)}
      </ul>
    </div>
  )
}

export default function ExplainPanel({ result, token, onUnauthorized }) {
  const [state, setState] = useState('idle')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const controllerRef = useRef(null)
  const prediction = readPrediction(result)

  useEffect(() => () => controllerRef.current?.abort(), [])

  if (!prediction?.label) return null

  async function load() {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setState('loading')
    setError('')

    try {
      const explanation = await fetchExplanation({
        prediction: prediction.label,
        risk: prediction.risk,
        confidence: prediction.confidence,
        probabilities: prediction.probabilities,
      }, token, controller.signal)
      setData(explanation)
      setState('done')
    } catch (err) {
      if (err.name === 'AbortError') return
      if (err.status === 401) {
        onUnauthorized?.()
        setState('idle')
        return
      }
      setError(err.message || 'Could not load the explanation.')
      setState('error')
    }
  }

  const urgencyLevel = String(data?.urgency?.level || 'low').toLowerCase()

  return (
    <section className="explain-panel" aria-live="polite">
      {state === 'idle' && (
        <div className="explain-cta">
          <div>
            <h3>Want this explained in plain language?</h3>
            <p>Get a simple explanation of {prediction.label}, what the result means, and what to do next.</p>
          </div>
          <button type="button" className="btn btn-dark" onClick={load}>Explain further</button>
        </div>
      )}

      {state === 'loading' && (
        <div className="explain-loading" role="status">
          <div className="loader" />
          <strong>Preparing your explanation</strong>
          <span>This usually takes a few seconds.</span>
        </div>
      )}

      {state === 'error' && (
        <div className="explain-error" role="alert">
          <div>
            <strong>We couldn’t load the explanation</strong>
            <p>{error}</p>
          </div>
          <button type="button" className="btn btn-light" onClick={load}>Try again</button>
        </div>
      )}

      {state === 'done' && data && (
        <div className="explain-body">
          <header className="explain-head">
            <div>
              <div className="kicker">DETAILED EXPLANATION</div>
              <h3>{prediction.label}</h3>
            </div>
            <button type="button" className="btn btn-light btn-sm" onClick={() => setState('idle')}>Hide</button>
          </header>

          {data.urgency?.text && (
            <div className={`explain-urgency urgency-${urgencyLevel}`}>
              <span className="explain-urgency-tag">{URGENCY_LABEL[urgencyLevel] || URGENCY_LABEL.low}</span>
              <p>{data.urgency.text}</p>
            </div>
          )}

          <div className="explain-text">
            {data.overview && <div><h4>What is it?</h4><p>{data.overview}</p></div>}
            {data.what_it_means && <div><h4>What your result means</h4><p>{data.what_it_means}</p></div>}
          </div>

          <div className="explain-grid">
            <ListBlock title="What to do next" items={data.next_steps} />
            <ListBlock title="Warning signs to watch for" items={data.warning_signs} tone="warn" />
            <ListBlock title="Questions to ask your doctor" items={data.questions_for_doctor} />
          </div>

          <p className="explain-disclaimer">
            This AI explanation is for education only, not a medical diagnosis. The classifier may be wrong.
            Please consult a qualified healthcare professional about any skin concern.
          </p>
        </div>
      )}
    </section>
  )
}
