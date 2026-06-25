import { useState } from 'react'
import SkinConcerns from '../components/SkinConcerns.jsx'
import Loader from '../components/Loader.jsx'
const API = import.meta.env.VITE_API_URL || ''

const CATEGORY_LABELS = {
  active_ingredients: 'Active Ingredients',
  safety:             'Safety',
  value_for_money:    'Value for Money',
  for_skin_concerns:  'For Your Concerns',
}

function ScoreCard({ name, result, isWinner }) {
  return (
    <div className={`card ${isWinner ? 'border-terra border-2' : ''}`}>
      {isWinner && <p className="text-[0.6rem] font-bold tracking-widest uppercase text-terra mb-1">👑 Winner</p>}
      <h3 className="font-serif text-xl font-semibold text-ink">{name}</h3>
      <div className="font-serif text-5xl font-semibold text-terra leading-none mt-2">
        {result?.score ?? '—'}
        <span className="text-xl text-muted/50">/10</span>
      </div>
      {result?.star_ingredients?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3">
          {result.star_ingredients.slice(0, 3).map(s => (
            <span key={s} className="pill-green text-[0.7rem]">✓ {s}</span>
          ))}
        </div>
      )}
      {result?.skip_ingredients?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {result.skip_ingredients.slice(0, 2).map(s => (
            <span key={s} className="pill-red text-[0.7rem]">✗ {s}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Compare() {
  const [nameA, setNameA] = useState('')
  const [ingA, setIngA]   = useState('')
  const [nameB, setNameB] = useState('')
  const [ingB, setIngB]   = useState('')
  const [concerns, setConcerns] = useState([])
  const [data, setData]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleCompare = async () => {
    if (!ingA.trim() || !ingB.trim()) return
    setLoading(true)
    setError(null)
    setData(null)
    try {
      const res = await fetch(`${API}/api/compare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ingredients_a: ingA, name_a: nameA || 'Product A',
          ingredients_b: ingB, name_b: nameB || 'Product B',
          skin_concerns: concerns,
        }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.detail || 'Comparison failed')
      setData(json)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const labelA = nameA || 'Product A'
  const labelB = nameB || 'Product B'

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-serif text-3xl font-semibold text-ink">Compare Products</h2>
        <p className="text-sm text-muted mt-1">Side-by-side breakdown — find out which one is actually better for your skin.</p>
      </div>

      <span className="section-label">Your Skin Concerns</span>
      <SkinConcerns selected={concerns} onChange={setConcerns} />

      <div className="grid grid-cols-2 gap-4 mt-5">
        <div>
          <span className="section-label">Product A — Name</span>
          <input className="input" placeholder="e.g. CeraVe" value={nameA} onChange={e => setNameA(e.target.value)} />
          <span className="section-label">Ingredients</span>
          <textarea className="textarea" rows={7} placeholder="Paste ingredient list..." value={ingA} onChange={e => setIngA(e.target.value)} />
        </div>
        <div>
          <span className="section-label">Product B — Name</span>
          <input className="input" placeholder="e.g. Neutrogena" value={nameB} onChange={e => setNameB(e.target.value)} />
          <span className="section-label">Ingredients</span>
          <textarea className="textarea" rows={7} placeholder="Paste ingredient list..." value={ingB} onChange={e => setIngB(e.target.value)} />
        </div>
      </div>

      <button
        className="btn-primary w-full mt-6"
        onClick={handleCompare}
        disabled={loading || !ingA.trim() || !ingB.trim()}
      >
        Compare →
      </button>

      {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
      {loading && <Loader message="Analyzing both products..." />}

      {data && (
        <div className="mt-8 space-y-4">
          <div className="text-center py-6 border-t border-b border-border">
            <p className="eyebrow">Head to Head</p>
            <p className="font-serif italic text-2xl text-ink mt-1">
              {data.comparison.winner === 'A'
                ? `🏆 ${labelA} wins`
                : data.comparison.winner === 'B'
                ? `🏆 ${labelB} wins`
                : "It's a tie"}
            </p>
            <p className="text-sm text-muted mt-1">{data.comparison.winner_reason}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <ScoreCard name={labelA} result={data.product_a} isWinner={data.comparison.winner === 'A'} />
            <ScoreCard name={labelB} result={data.product_b} isWinner={data.comparison.winner === 'B'} />
          </div>

          <div className="card">
            <p className="eyebrow">Category Breakdown</p>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
              const cat = data.comparison.categories?.[key] || {}
              const winnerLabel = cat.winner === 'A' ? labelA : cat.winner === 'B' ? labelB : 'Tie'
              return (
                <div key={key} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                  <span className="text-[0.65rem] font-bold uppercase tracking-widest text-muted w-32 shrink-0 pt-0.5">{label}</span>
                  <span className="text-xs font-semibold text-terra w-24 shrink-0">{winnerLabel}</span>
                  <span className="text-xs text-ink/70 leading-relaxed">{cat.reason}</span>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <div className="card">
                <p className="eyebrow">{labelA} — Pros</p>
                <ul className="text-sm space-y-1 list-disc list-inside text-ink/80">
                  {data.comparison.product_a_pros?.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>
              <div className="card">
                <p className="eyebrow">{labelA} — Cons</p>
                <ul className="text-sm space-y-1 list-disc list-inside text-ink/80">
                  {data.comparison.product_a_cons?.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>
            <div className="space-y-3">
              <div className="card">
                <p className="eyebrow">{labelB} — Pros</p>
                <ul className="text-sm space-y-1 list-disc list-inside text-ink/80">
                  {data.comparison.product_b_pros?.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>
              <div className="card">
                <p className="eyebrow">{labelB} — Cons</p>
                <ul className="text-sm space-y-1 list-disc list-inside text-ink/80">
                  {data.comparison.product_b_cons?.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {data.comparison.verdict && (
            <div className="bg-ink text-cream rounded-xl p-6">
              <p className="text-[0.62rem] font-semibold tracking-[0.14em] uppercase text-terra mb-2">Final Verdict</p>
              <p className="text-sm leading-relaxed font-light text-cream/90">{data.comparison.verdict}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}