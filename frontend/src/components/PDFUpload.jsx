import { useRef, useState } from 'react'
import { FileUp } from 'lucide-react'

const MAX_SIZE = 25 * 1024 * 1024

export default function PDFUpload({ onFile }) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  const handleFile = (file) => {
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.pdf')) return setError('Please choose a PDF file.')
    if (file.size > MAX_SIZE) return setError('That file is over 25 MB.')
    setError('')
    onFile(file)
  }

  return (
    <div className="upload-card">
      <div
        className={`dropzone ${dragging ? 'dragging' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]) }}
      >
        <span className="upload-icon"><FileUp size={24} /></span>
        <h3>Drop a PDF here</h3>
        <p>PDF files up to 25 MB</p>
        <button className="btn btn-red" onClick={() => inputRef.current.click()}>Choose a PDF</button>
        <input ref={inputRef} type="file" accept="application/pdf" hidden onChange={(e) => handleFile(e.target.files[0])} />
      </div>
      {error && <p className="status" role="alert">{error}</p>}
    </div>
  )
}
