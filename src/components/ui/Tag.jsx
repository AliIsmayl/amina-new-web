const TONES = {
  gold: 'border-gold/40 text-accent-text bg-gold/8',
  navy: 'border-navy-light/50 text-fg bg-navy/20',
  muted: 'border-line-subtle text-fg-muted',
  light: 'border-light-line text-light-muted',
  // Şəkil/gradient üzərində — hər iki rejimdə tünd altlıq oxunaqlığı saxlayır
  overlay: 'border-gold/40 bg-photo-veil/65 text-gold-soft backdrop-blur-sm',
}

/** Kiçik etiket — kateqoriya, səviyyə, idman növü. */
export default function Tag({ children, tone = 'gold', className = '' }) {
  return (
    <span
      className={`rounded-soft inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase ${TONES[tone] ?? TONES.gold} ${className}`}
    >
      {children}
    </span>
  )
}
