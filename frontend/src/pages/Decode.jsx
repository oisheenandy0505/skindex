import { useState } from 'react'
import SkinConcerns from '../components/SkinConcerns.jsx'
import AnalysisResult from '../components/AnalysisResult.jsx'
import Loader from '../components/Loader.jsx'

const API = import.meta.env.VITE_API_URL || ''

export default function Decode() {
  const [ingredients, setIngredients] = useState('')
  const [productName, setProductName] = useState('')
  const [concerns, setConcerns] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async () => {
    if (!ingredients.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch(`${API}/api/decode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients, skin_concerns: concerns, product_name: productName }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Something went wrong')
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
        <h2 className="font-serif text-3xl font-semibold text-ink">Decode a Label</h2>
        <p className="text-sm text-muted mt-1">Paste any INCI ingredient list and get an honest breakdown.</p>
      </div>

      <span className="section-label">Product Name <span className="normal-case font-normal">(optional)</span></span>
      <input
        className="input"
        placeholder="e.g. CeraVe Moisturising Cream"
        value={productName}
        onChange={e => setProductName(e.target.value)}
      />

      <span className="section-label">Ingredient List</span>
      <textarea
        className="textarea"
        rows={6}
        placeholder="Aqua, Glycerin, Niacinamide, Caprylic/Capric Triglyceride..."
        value={ingredients}
        onChange={e => setIngredients(e.target.value)}
      />

      <span className="section-label">Your Skin Concerns <span className="normal-case font-normal">(optional)</span></span>
      <SkinConcerns selected={concerns} onChange={setConcerns} />

      <button
        className="btn-primary w-full mt-6"
        onClick={handleSubmit}
        disabled={loading || !ingredients.trim()}
      >
        Decode This Label →
      </button>

      {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
      {loading && <Loader message="Reading between the lines..." />}
      {result && <AnalysisResult result={result} />}
    </div>
  )
}