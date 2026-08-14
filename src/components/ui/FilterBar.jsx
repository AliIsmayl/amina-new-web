/**
 * Bir sətirdə yerləşən süzgəc düymələri.
 * Seçilmiş bənd `aria-pressed` ilə də bildirilir — yalnız rəngə bağlı deyil.
 */
export default function FilterBar({ options = [], value, onChange, className = '', label = 'Süzgəc' }) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex flex-wrap gap-2 ${className}`}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-soft border px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
              active
                ? 'border-gold bg-gold/12 text-accent-text'
                : 'border-line-subtle text-fg-muted hover:border-gold/50 hover:text-fg'
            }`}
          >
            {option.label}
            {option.count != null && (
              <span className="ml-2 opacity-60 tabular-nums">{option.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
