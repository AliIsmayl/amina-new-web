import { useEffect } from 'react'
import { site } from '../data'

/** Səhifə başlığını brendlə birlikdə qurur. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${site.short}` : `${site.short} — ${site.name}`
  }, [title])
}
