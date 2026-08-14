import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/** Görünəndə 0-dan hədəfə qədər sayan rəqəm. */
export default function Counter({ to = 0, duration = 1.6, prefix = '', suffix = '', raw = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    // `raw` — il kimi dəyərlər sayılmır, olduğu kimi göstərilir
    if (raw || reduced) {
      setValue(to)
      return
    }
    if (!inView) return

    let frame
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / (duration * 1000), 1)
      // easeOutExpo — sonda yumşaq dayanır
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setValue(Math.round(to * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, duration, reduced, raw])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
