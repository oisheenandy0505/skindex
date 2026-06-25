const ALL_CONCERNS = [
  'Hormonal acne', 'Dry skin', 'Oily skin', 'Sensitive skin',
  'Hyperpigmentation', 'Anti-aging', 'Rosacea', 'Eczema',
  'Large pores', 'Dull skin', 'Clogged pores',
]

export default function SkinConcerns({ selected, onChange }) {
  const toggle = (concern) => {
    onChange(
      selected.includes(concern)
        ? selected.filter(c => c !== concern)
        : [...selected, concern]
    )
  }

  return (
    <div className="flex flex-wrap gap-2 mt-1">
      {ALL_CONCERNS.map(concern => {
        const active = selected.includes(concern)
        return (
          <button
            key={concern}
            onClick={() => toggle(concern)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-100 ${
              active
                ? 'bg-terra text-cream border-terra'
                : 'bg-white text-muted border-border hover:border-terra hover:text-terra'
            }`}
          >
            {concern}
          </button>
        )
      })}
    </div>
  )
}