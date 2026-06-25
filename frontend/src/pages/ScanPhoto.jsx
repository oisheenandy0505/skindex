import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import SkinConcerns from '../components/SkinConcerns.jsx'
import AnalysisResult from '../components/AnalysisResult.jsx'
import Loader from '../components/Loader.jsx'

const API = import.meta.env.VITE_API_URL || ''

export default function ScanPhoto() {
  const [file, setFile]           = useState(null)
  const [preview, setPreview]     = useState(null)
  const [productName, setProductName] = useState('')
  const [concerns, setConcerns]   = useState([])
  const [result, setResult]       = useState(null)
  const [extracted, setExtracted] = useState(null)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)

  const onDrop = useCallback(accepted => {
    const f = accepted[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setResult(null)
    setExtracted(null)
    setError(null)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
  })

  const handleScan = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    setResult(null)
    setExtracted(null)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('product_name', productName)
      formData.append('skin_concerns', JSON.stringify(concerns))

      const res = await fetch(`${API}/api/scan`, { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Could not read this label.')
      setExtracted(data.extracted_ingredients)
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-serif text-3xl font-semibold text-ink">Scan a Label</h2>
        <p className="text-sm text-muted mt-1">Upload a product photo — we'll extract and decode the ingredients automatically.</p>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-terra bg-blush' : 'border-border hover:border-terra'
        }`}
      >
        <input {...getInputProps()} />
        {preview ? (
          <img src={preview} alt="Label preview" className="max-h-64 mx-auto rounded-lg object-contain" />
        ) : (
          <div className="space-y-2">
            <div className="text-3xl">📷</div>
            <p className="text-sm font-medium text-ink">Drop a label photo here</p>
            <p className="text-xs text-muted">or click to browse — JPG, PNG, WEBP</p>
          </div>
        )}
      </div>

      {preview && (
        <button
          onClick={() => { setFile(null); setPreview(null); setResult(null); }}
          className="text-xs text-muted hover:text-terra mt-2 transition-colors"
        >
          ✕ Remove photo
        </button>
      )}

      <span className="section-label">Product Name <span className="normal-case font-normal">(optional)</span></span>
      <input
        className="input"
        placeholder="e.g. The Ordinary Niacinamide"
        value={productName}
        onChange={e => setProductName(e.target.value)}
      />

      <span className="section-label">Your Skin Concerns <span className="normal-case font-normal">(optional)</span></span>
      <SkinConcerns selected={concerns} onChange={setConcerns} />

      <button
        className="btn-primary w-full mt-6"
        onClick={handleScan}
        disabled={loading || !file}
      >
        Scan & Decode →
      </button>

      {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
      {loading && <Loader message="Extracting ingredients from photo..." />}

      {extracted && (
        <div className="mt-4 bg-blush rounded-xl p-4">
          <p className="eyebrow mb-1">Extracted Ingredients</p>
          <p className="text-xs text-ink/70 leading-relaxed">{extracted}</p>
        </div>
      )}

      {result && <AnalysisResult result={result} />}
    </div>
  )
}