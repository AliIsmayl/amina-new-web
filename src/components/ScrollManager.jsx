import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Marşrut dəyişəndə yuxarı qaytarır; `#hash` varsa həmin bölməyə sürüşür.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Elementin render olunmasını gözləyirik
      const id = hash.slice(1)
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
