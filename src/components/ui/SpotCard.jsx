import { useCallback } from 'react'

/**
 * Kursorun ardınca qızılı işıq ləkəsi gəzdirən kart sarğısı.
 * Effekt CSS-dədir (.spot-card) — burada yalnız koordinat dəyişənləri yenilənir.
 */
export default function SpotCard({ children, as: Tag = 'div', className = '', ...rest }) {
  const onMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }, [])

  return (
    <Tag onMouseMove={onMouseMove} className={`spot-card ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
