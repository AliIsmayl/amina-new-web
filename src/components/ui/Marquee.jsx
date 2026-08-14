/**
 * Sonsuz sürüşən lent. Siyahı iki dəfə çəkilir ki, döngə görünməz olsun.
 * Kursor üstünə gələndə dayanır (CSS: .marquee-wrap:hover).
 */
export default function Marquee({ items = [], duration = 38, separator = '◆', className = '' }) {
  const row = [...items, ...items]

  return (
    <div className={`marquee-wrap marquee-mask overflow-hidden ${className}`}>
      <div className="marquee-track" style={{ '--marquee-duration': `${duration}s` }}>
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 px-6 text-sm font-semibold tracking-[0.22em] uppercase"
            aria-hidden={i >= items.length ? 'true' : undefined}
          >
            <span className="text-fg-muted">{item}</span>
            <span className="text-gold/60">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
