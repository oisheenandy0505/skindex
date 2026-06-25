const BADGE = {
  Great:      'bg-green-50 text-green-800',
  Good:       'bg-green-50 text-green-800',
  Mixed:      'bg-amber-50 text-amber-800',
  Concerning: 'bg-red-50 text-red-800',
}

function Pill({ children, variant = 'blush' }) {
  return <span className={`pill-${variant} mr-1.5 mb-1.5`}>{children}</span>
}

function Card({ eyebrow, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {children}
    </div>
  )
}

export default function AnalysisResult({ result, productName }) {
  if (!result) return null
  if (result.error) return <p className="text-red-600 text-sm mt-4">{result.error}</p>

  const rating = result.overall_rating || 'Mixed'
  const score  = result.score ?? '—'

  return (
    <div className="mt-8 flex gap-6 items-start">
      <div className="w-48 shrink-0 sticky top-6 space-y-3">
        <div className="card text-center py-6">
          <p className="eyebrow mb-1">{productName || result.product_name || 'Result'}</p>
          <div className="font-serif text-6xl font-semibold text-terra leading-none">
            {score}
            <span className="text-2xl text-muted/50">/10</span>
          </div>
          <span className={`inline-block mt-2 text-[0.6rem] font-bold tracking-[0.1em] uppercase px-2.5 py-0.5 rounded-full ${BADGE[rating] || BADGE.Mixed}`}>
            {rating}
          </span>
          <p className="font-serif italic text-sm text-ink mt-3 leading-snug">
            "{result.one_line_verdict}"
          </p>
        </div>

        <div className="card space-y-3">
          {[
            { num: result.total_ingredients ?? 0, label: 'Ingredients', color: 'text-ink' },
            { num: result.star_ingredients?.length ?? 0, label: 'Star Players', color: 'text-sage' },
            { num: result.watch_out_for?.length ?? 0, label: 'Watch Outs', color: 'text-amber-600' },
            { num: result.greenwashing_callouts?.length ?? 0, label: 'Greenwashing', color: 'text-red-500' },
          ].map(({ num, label, color }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted">{label}</span>
              <span className={`font-serif text-xl font-semibold ${color}`}>{num}</span>
            </div>
          ))}
        </div>

        {result.best_for?.length > 0 && (
          <div className="card">
            <p className="eyebrow">Best For</p>
            <div className="space-y-1">
              {result.best_for.map(b => (
                <p key={b} className="text-xs text-ink/70 leading-relaxed">· {b}</p>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {result.star_ingredients?.length > 0 && (
            <Card eyebrow="⭐ Star Ingredients">
              <div className="flex flex-wrap">
                {result.star_ingredients.map(i => <Pill key={i} variant="green">✓ {i}</Pill>)}
              </div>
            </Card>
          )}
          {result.skip_ingredients?.length > 0 && (
            <Card eyebrow="🚫 Skip These">
              <div className="flex flex-wrap">
                {result.skip_ingredients.map(i => <Pill key={i} variant="red">✗ {i}</Pill>)}
              </div>
            </Card>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {result.what_it_does_well?.length > 0 && (
            <Card eyebrow="✅ What It Does Well">
              <ul className="text-sm text-ink space-y-1.5 leading-relaxed list-disc list-inside">
                {result.what_it_does_well.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </Card>
          )}
          {result.watch_out_for?.length > 0 && (
            <Card eyebrow="⚠️ Watch Out For">
              <ul className="text-sm text-ink space-y-1.5 leading-relaxed list-disc list-inside">
                {result.watch_out_for.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </Card>
          )}
        </div>

        {result.ingredient_conflicts?.length > 0 && (
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">
            <p className="eyebrow">⚡ Ingredient Conflicts</p>
            <ul className="text-sm text-ink space-y-1.5 list-disc list-inside">
              {result.ingredient_conflicts.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}

        {result.greenwashing_callouts?.length > 0 && (
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
            <p className="eyebrow">🚩 Greenwashing Callouts</p>
            <div className="flex flex-wrap mb-2">
              {result.greenwashing_callouts.map(g => <Pill key={g} variant="orange">🚩 {g}</Pill>)}
            </div>
            <p className="text-xs text-muted italic">These terms sound meaningful but have no regulated definition in cosmetics.</p>
          </div>
        )}

        {result.hormonal_acne_flags?.length > 0 && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-5">
            <p className="eyebrow">🌙 Hormonal Acne Flags</p>
            <div className="flex flex-wrap">
              {result.hormonal_acne_flags.map(h => <Pill key={h} variant="red">{h}</Pill>)}
            </div>
          </div>
        )}

        {result.bottom_line && (
          <div className="bg-ink text-cream rounded-xl p-6">
            <p className="text-[0.62rem] font-semibold tracking-[0.14em] uppercase text-terra mb-2">The Bottom Line</p>
            <p className="text-sm leading-relaxed font-light text-cream/90">{result.bottom_line}</p>
          </div>
        )}

        {result.ingredient_list?.length > 0 && (
          <details className="card cursor-pointer">
            <summary className="text-sm font-medium text-muted hover:text-ink transition-colors select-none">
              See full ingredient list ({result.ingredient_list.length})
            </summary>
            <ol className="mt-3 text-xs text-muted space-y-1 leading-relaxed">
              {result.ingredient_list.map((ing, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-muted/40 w-5 text-right shrink-0">{i + 1}.</span>
                  <span>{ing}</span>
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>
    </div>
  )
}