import { useMemo, useState } from 'react'

/**
 * İllər üzrə medal sayı — yığılmış sütun diaqramı (inline SVG).
 *
 * Rənglər `--color-chart-*` tokenlərindəndir; hər iki rejim üçün ayrıca
 * yoxlanılıb (işıqlıq zolağı, xroma həddi, rəng korluğu ayırdetməsi, kontrast).
 * Eyni məlumat cədvəl şəklində də verilir — identifikasiya yalnız rəngə bağlı deyil.
 */

const SERIES = [
  { key: 'gold', label: 'Qızıl', color: 'var(--color-chart-gold)' },
  { key: 'silver', label: 'Gümüş', color: 'var(--color-chart-silver)' },
  { key: 'bronze', label: 'Bürünc', color: 'var(--color-chart-bronze)' },
]

// Həndəsə — viewBox vahidləri
const W = 760
const H = 340
const PAD = { top: 16, right: 16, bottom: 44, left: 44 }
const PLOT_W = W - PAD.left - PAD.right
const PLOT_H = H - PAD.top - PAD.bottom
const SEG_GAP = 2 // seqmentlər arasında səth boşluğu
const RADIUS = 4 // yalnız sütunun yuxarı ucunda

/** Yuxarı iki küncü yumru olan düzbucaqlı. */
function topRoundedPath(x, y, w, h, r) {
  const radius = Math.min(r, h, w / 2)
  if (radius <= 0) return `M${x} ${y}h${w}v${h}h${-w}Z`
  return `M${x} ${y + radius}a${radius} ${radius} 0 0 1 ${radius} ${-radius}h${w - 2 * radius}a${radius} ${radius} 0 0 1 ${radius} ${radius}v${h - radius}h${-w}Z`
}

/** Şkala üçün yuxarıya yuvarlaqlaşdırılmış «gözəl» hədd. */
function niceMax(value) {
  if (value <= 0) return 10
  const step = Math.pow(10, Math.floor(Math.log10(value))) / 2
  return Math.ceil(value / step) * step
}

export default function MedalChart({ data = [], caption }) {
  const [hover, setHover] = useState(null)
  const [showTable, setShowTable] = useState(false)

  const { max, ticks, bandWidth, barWidth } = useMemo(() => {
    const totals = data.map((d) => d.gold + d.silver + d.bronze)
    const m = niceMax(Math.max(...totals, 1))
    const band = PLOT_W / Math.max(data.length, 1)
    return {
      max: m,
      ticks: [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(m * t)),
      bandWidth: band,
      barWidth: Math.min(band * 0.52, 58),
    }
  }, [data])

  const yOf = (value) => PAD.top + PLOT_H - (value / max) * PLOT_H

  if (!data.length) return null

  return (
    <figure className="m-0">
      {/* Əfsanə + cədvəl açarı */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap items-center gap-5">
          {SERIES.map((s) => (
            <li key={s.key} className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ background: s.color }}
                aria-hidden="true"
              />
              <span className="text-fg-muted text-xs font-medium tracking-[0.08em] uppercase">
                {s.label}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="text-fg-muted hover:text-accent-text text-xs font-medium underline underline-offset-4 transition-colors"
        >
          {showTable ? 'Diaqramı göstər' : 'Cədvəl kimi göstər'}
        </button>
      </div>

      {showTable ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[26rem] text-sm">
            <caption className="text-fg-muted mb-3 text-left text-xs">{caption}</caption>
            <thead>
              <tr className="border-line-subtle border-b">
                <th scope="col" className="text-fg-muted py-2 text-left font-medium">
                  İl
                </th>
                {SERIES.map((s) => (
                  <th key={s.key} scope="col" className="text-fg-muted py-2 text-right font-medium">
                    {s.label}
                  </th>
                ))}
                <th scope="col" className="text-fg py-2 text-right font-semibold">
                  Cəmi
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.year} className="border-line-subtle border-b last:border-0">
                  <th scope="row" className="text-fg py-2.5 text-left font-medium">
                    {row.year}
                  </th>
                  {SERIES.map((s) => (
                    <td key={s.key} className="text-fg-muted py-2.5 text-right tabular-nums">
                      {row[s.key]}
                    </td>
                  ))}
                  <td className="text-accent-text py-2.5 text-right font-semibold tabular-nums">
                    {row.gold + row.silver + row.bronze}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={caption}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Şəbəkə xətləri və y oxu — geridə qalan tonda */}
            {ticks.map((tick) => (
              <g key={tick}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={yOf(tick)}
                  y2={yOf(tick)}
                  stroke="var(--color-chart-grid)"
                  strokeWidth="1"
                />
                <text
                  x={PAD.left - 10}
                  y={yOf(tick) + 4}
                  textAnchor="end"
                  className="fill-[var(--color-fg-muted)] text-[11px] tabular-nums"
                >
                  {tick}
                </text>
              </g>
            ))}

            {data.map((row, i) => {
              const cx = PAD.left + bandWidth * i + bandWidth / 2
              const x = cx - barWidth / 2
              const total = row.gold + row.silver + row.bronze
              const dimmed = hover !== null && hover !== i

              // Aşağıdan yuxarıya: qızıl → gümüş → bürünc
              let cursor = 0
              const segments = SERIES.map((s) => {
                const value = row[s.key]
                const yTop = yOf(cursor + value)
                const yBottom = yOf(cursor)
                cursor += value
                return { ...s, value, yTop, height: Math.max(yBottom - yTop, 0) }
              })

              return (
                <g
                  key={row.year}
                  opacity={dimmed ? 0.42 : 1}
                  style={{ transition: 'opacity 0.2s' }}
                >
                  {segments.map((seg, si) => {
                    if (seg.value === 0) return null
                    const isTop = si === segments.length - 1 || segments.slice(si + 1).every((s) => s.value === 0)
                    // Seqmentlər arasında 2px səth boşluğu
                    const gap = isTop ? 0 : SEG_GAP
                    const h = Math.max(seg.height - gap, 1)
                    return isTop ? (
                      <path
                        key={seg.key}
                        d={topRoundedPath(x, seg.yTop, barWidth, h, RADIUS)}
                        fill={seg.color}
                      />
                    ) : (
                      <rect
                        key={seg.key}
                        x={x}
                        y={seg.yTop + gap}
                        width={barWidth}
                        height={h}
                        fill={seg.color}
                      />
                    )
                  })}

                  {/* Cəmi — birbaşa etiket */}
                  <text
                    x={cx}
                    y={yOf(total) - 10}
                    textAnchor="middle"
                    className="fill-[var(--color-fg)] text-[12px] font-semibold tabular-nums"
                  >
                    {total}
                  </text>

                  {/* İl */}
                  <text
                    x={cx}
                    y={H - PAD.bottom + 22}
                    textAnchor="middle"
                    className="fill-[var(--color-fg-muted)] text-[12px]"
                  >
                    {row.year}
                  </text>

                  {/* Hover sahəsi — markadan geniş */}
                  <rect
                    x={PAD.left + bandWidth * i}
                    y={PAD.top}
                    width={bandWidth}
                    height={PLOT_H}
                    fill="transparent"
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                  />
                </g>
              )
            })}

            {/* Baza xətti */}
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(0)}
              y2={yOf(0)}
              stroke="var(--color-line-strong)"
              strokeWidth="1"
            />
          </svg>

          {/* Tooltip */}
          {hover !== null && (
            <div
              className="border-line rounded-card bg-card/95 pointer-events-none absolute top-2 z-10 border p-3 shadow-xl backdrop-blur-md"
              style={{
                left: `${((PAD.left + bandWidth * hover + bandWidth / 2) / W) * 100}%`,
                transform: 'translateX(-50%)',
              }}
            >
              <p className="text-fg text-xs font-semibold">{data[hover].year}</p>
              <ul className="mt-2 space-y-1">
                {SERIES.map((s) => (
                  <li key={s.key} className="flex items-center gap-2.5 text-xs whitespace-nowrap">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ background: s.color }}
                      aria-hidden="true"
                    />
                    <span className="text-fg-muted">{s.label}</span>
                    <span className="text-fg ml-auto font-semibold tabular-nums">
                      {data[hover][s.key]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {caption && !showTable && (
        <figcaption className="text-fg-muted mt-5 text-xs">{caption}</figcaption>
      )}
    </figure>
  )
}
