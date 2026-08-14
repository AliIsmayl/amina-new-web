import { useState } from 'react'

/**
 * Şəkil + ehtiyat örtük.
 *
 * Real foto varsa göstərilir; fayl yoxdursa və ya yüklənmirsə brend rənglərində
 * deterministik gradient və monoqram çəkilir. Beləliklə sayt heç bir şəkil faylı
 * olmadan da tam görünür, sonradan `public/images/...` əlavə etmək kifayətdir.
 */

const PALETTES = [
  ['#0f2a52', '#18407c'],
  ['#122c4e', '#2b5aa6'],
  ['#0b1e3a', '#1d4a8f'],
  ['#14243d', '#3163ad'],
  ['#102546', '#245093'],
]

function hash(text = '') {
  let h = 0
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) | 0
  return Math.abs(h)
}

/** Ad və soyadın baş hərfləri, yoxdursa ilk iki hərf. */
function monogram(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return text.trim().slice(0, 2).toUpperCase() || 'A'
}

export default function Poster({
  src,
  alt = '',
  seed = alt,
  className = '',
  imgClassName = 'photo-card',
  icon: Icon,
  label,
  // Fon kimi istifadə olunanda monoqram/ikon çəkilmir — yalnız gradient qalır
  showGlyph = true,
}) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  if (showImage) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName} ${className}`}
      />
    )
  }

  const key = hash(seed || alt || 'amina')
  const [from, to] = PALETTES[key % PALETTES.length]
  const angle = 120 + (key % 5) * 24

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(${angle}deg, ${from}, ${to})` }}
    >
      {/* qızılı işıq ləkəsi */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 60% at ${25 + (key % 50)}% 20%, rgba(204,184,146,0.28), transparent 70%)`,
        }}
      />
      {/* incə şəbəkə */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(204,184,146,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(204,184,146,0.10) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />
      {showGlyph && (
      <div className="relative flex flex-col items-center gap-2 text-center">
        {Icon ? (
          <Icon className="size-10 text-[#ccb892]" strokeWidth={1.25} aria-hidden="true" />
        ) : (
          <span className="text-3xl font-semibold tracking-[0.12em] text-[#ccb892]">
            {monogram(seed || alt)}
          </span>
        )}
        {label && (
          <span className="px-4 text-[11px] font-medium tracking-[0.18em] text-[#ccb892]/70 uppercase">
            {label}
          </span>
        )}
      </div>
      )}
    </div>
  )
}
