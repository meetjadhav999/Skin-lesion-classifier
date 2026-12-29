import { useRef, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'

export default function UploadZone({ onFileSelected }) {
  const { showToast } = useApp()
  const fileInputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  function validateAndEmit(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please choose an image file.')
      return
    }
    onFileSelected(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files[0]) validateAndEmit(e.dataTransfer.files[0])
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click()
  }

  return (
    <div className="upload-card reveal">
      <div
        className={`dropzone${dragging ? ' drag' : ''}`}
        tabIndex={0}
        role="button"
        aria-label="Upload skin image"
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={handleKeyDown}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={(e) => { e.preventDefault(); setDragging(false) }}
        onDrop={handleDrop}
      >
        <div className="upload-icon">⇧</div>
        <h3>Drop your image here</h3>
        <p>or <strong>click to browse</strong></p>
        <small>JPG, JPEG, PNG • clear close-up recommended</small>
        <input
          type="file"
          accept="image/*"
          hidden
          ref={fileInputRef}
          onChange={(e) => { if (e.target.files[0]) validateAndEmit(e.target.files[0]) }}
        />
      </div>
      <div className="privacy-note">🔒 Your selected image stays in this browser demo.</div>
    </div>
  )
}
