// Base URL of the Django backend. Override with VITE_API_BASE_URL in a .env file.
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8000'

/** Error type that carries the HTTP status so callers can react to 401s. */
export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Turns DRF's various error shapes ({detail}, {field: [msgs]}) into one readable string. */
function extractErrorMessage(body, fallback) {
  if (!body || typeof body !== 'object') return fallback
  if (typeof body.detail === 'string') return body.detail
  const parts = Object.entries(body).map(([field, msgs]) => {
    const text = Array.isArray(msgs) ? msgs.join(' ') : String(msgs)
    return field === 'non_field_errors' ? text : `${field}: ${text}`
  })
  return parts.length ? parts.join(' ') : fallback
}

async function request(path, { method = 'GET', token, json, formData } = {}) {
  const headers = {}
  if (token) headers.Authorization = `Token ${token}`
  if (json) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: json ? JSON.stringify(json) : formData,
    })
  } catch {
    throw new ApiError(
      `Could not reach the server at ${API_BASE_URL}. Make sure the Django backend is running.`,
      0,
    )
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    // non-JSON response; leave body as null
  }

  if (!response.ok) {
    throw new ApiError(extractErrorMessage(body, `Request failed (${response.status}).`), response.status)
  }
  return body
}

// ===== Auth =====
export function loginUser(username, password) {
  return request('/api/auth/login/', { method: 'POST', json: { username, password } })
}

export function registerUser(username, email, password) {
  return request('/api/auth/register/', { method: 'POST', json: { username, email, password } })
}

// ===== Predict (requires auth) =====
export function predictImage(file, token) {
  const formData = new FormData()
  formData.append('file', file)
  return request('/api/predict/', { method: 'POST', token, formData })
}

// ===== History (requires auth) =====
export function fetchHistory(token) {
  return request('/api/history/', { token })
}
