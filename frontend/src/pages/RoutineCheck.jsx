import { useState } from 'react'
import SkinConcerns from '../components/SkinConcerns.jsx'
import Loader from '../components/Loader.jsx'

const API = import.meta.env.VITE_API_URL || ''

function ProductSlot({ index, product, onChange, onRemove, removable }) {
  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-widest uppercase text-muted">Product {index + 1}</span>
        {removable && (
          <button onClick={onRemove} className="text-xs text-muted hover:text-red-500 transition-colors">✕ Remove</button>
        )}
      </div>
      <input
        className="input"
        placeholder="Product name (e.g. Cleanser, Toner...)"
        value={product.name}
        onChange={e => onChange({ ...product, name: e.target.value })}
      />
      <textarea
        className="textarea"
        rows={4}
        placeholder="Paste ingredient list..."
        value={product.ingredients}
        onChange={e => onChange({ ...product, ingredients: e.target.value })}
      />
    </div>
  )
}

export default function RoutineCheck() {
  const [products, setProducts] = useState([
    { name: '', ingredients: '' },
    { name: '', ingredients: '' },
  ])
  const [concerns, setConcerns] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const updateProduct = (i, val) => {
    const updated = [...products]
    updated[i] = val
    setProducts(updated)
  }

  const addProduct = () => {
    if (products.length < 6) setProducts([...products, { name: '', ingredients: '' }])
  }

  const removeProduct = (i) => {
    setProducts(products.filter((_, idx) => idx !== i))
  }

  const handleAnalyze = async () => {
    const filled = products.filter(p => p.ingredients.trim())
    if (filled.length < 2) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch(`${API}/api/routine`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products: filled, skin_concerns: concerns }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Analysis failed')
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const filledCount = products.filter(p => p.ingredients.trim()).length

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-serif text-3xl font-semibold text-ink">Routine Check</h2>
        <p className="text-sm text-muted mt-1">Add your full routine — we'll find cross-product conflicts, redundancies, and what's missing.</p>
      </div>

      <span className="section-label">Your Skin Concerns</span>
      <SkinConcerns selected={concerns} onChange={setConcerns} />

      <div className="mt-5 space-y-3">
        {products.map((p, i) => (
          <ProductSlot
            key={i}
            index={i}
            product={p}
            onChange={val => updateProduct(i, val)}
            onRemove={() => removeProduct(i)}
            removable={products.length > 2}
          />
        ))}
      </div>

      <div className="flex gap-3 mt-4">
        {products.length < 6 && (
          <button onClick={addProduct} className="btn-secondary">+ Add Product</button>
        )}
        <button
          onClick={() => setProducts([{ name: '', ingredients: '' }, { name: '', ingredients: '' }])}
          className="btn-secondary"
        >
          Clear All
        </button>
      </div>

      <button
        className="btn-primary w-full mt-4"
        onClick={handleAnalyze}
        disabled={loading || filledCount < 2}
      >
        Analyze My Routine →
      </button>

      {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
      {loading && <Loader message={`Analyzing ${filledCount} products...`} />}

      {result && (
        <div className="mt-8 space-y-4">
          <div className="text-center py-8 border-t border-b border-border">
            <p className="eyebrow">Your Routine</p>
            <div className="font-serif text-8xl font-semibold text-terra leading-none">
              {result.routine_score ?? '—'}
              <span className="text-3xl text-muted/50">/10</span>
            </div>
            <p className="font-serif italic text-xl text-ink mt-3 max-w-md mx-auto leading-snug">
              "{result.overall_verdict}"
            </p>
          </div>

          <div>
            <p className="eyebrow">Product Breakdown</p>
            <div className="space-y-2">
              {result.product_ratings?.map((pr, i) => (
                <div key={i} className="card flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${
                    pr.keep ? 'bg-green-50 text-sage' : 'bg-red-50 text-red-600'
                  }`}>
                    {pr.keep ? '✓' : '✗'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-ink">{pr.name}</p>
                    <p className="text-xs text-muted mt-0.5">{pr.role_in_routine}</p>
                    <p className="text-xs text-ink/60 mt-1">{pr.reason}</p>
                  </div>
                  <span className={`text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                    pr.keep ? 'bg-green-50 text-sage' : 'bg-red-50 text-red-600'
                  }`}>
                    {pr.keep ? 'Keep' : 'Reconsider'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
              {result.cross_product_conflicts?.length > 0 && (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">
                  <p className="eyebrow">⚡ Conflicts</p>
                  <ul className="text-sm space-y-1.5 list-disc list-inside text-ink/80">
                    {result.cross_product_conflicts.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              )}
              {result.redundancies?.length > 0 && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                  <p className="eyebrow">🔁 Redundancies</p>
                  <ul className="text-sm space-y-1.5 list-disc list-inside text-ink/80">
                    {result.redundancies.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
              )}
            </div>
            <div className="space-y-3">
              {result.missing?.length > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-5">
                  <p className="eyebrow">🔍 Missing Steps</p>
                  <ul className="text-sm space-y-1.5 list-disc list-inside text-ink/80">
                    {result.missing.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>
              )}
              {result.synergies?.length > 0 && (
                <div className="card">
                  <p className="eyebrow">✨ Synergies</p>
                  <ul className="text-sm space-y-1.5 list-disc list-inside text-ink/80">
                    {result.synergies.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {result.order_recommendation?.length > 0 && (
            <div className="card">
              <p className="eyebrow">📋 Recommended Application Order</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {result.order_recommendation.map((step, i) => (
                  <span key={i} className="pill-blush">
                    <span className="font-bold mr-1">{i + 1}.</span> {step}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.bottom_line && (
            <div className="bg-ink text-cream rounded-xl p-6">
              <p className="text-[0.62rem] font-semibold tracking-[0.14em] uppercase text-terra mb-2">Bottom Line</p>
              <p className="text-sm leading-relaxed font-light text-cream/90">{result.bottom_line}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}