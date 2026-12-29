import { useApp } from '../../context/AppContext.jsx'

export default function Toast() {
  const { toastMessage, toastVisible } = useApp()

  return (
    <div className={`toast${toastVisible ? ' show' : ''}`} role="status" aria-live="polite">
      {toastMessage}
    </div>
  )
}
