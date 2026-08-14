import { useEffect, useState } from 'react'
import { fetchResource, initialResource, isApiEnabled } from '../data'

/**
 * Resursu data qatından oxuyur.
 * Statik rejimdə dəyər ilk render-də hazırdır — `loading` heç vaxt true olmur.
 * API açılanda eyni hook avtomatik yüklənmə və xəta vəziyyətlərini idarə edir.
 */
export function useResource(key) {
  const [data, setData] = useState(() => initialResource(key))
  const [loading, setLoading] = useState(isApiEnabled)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isApiEnabled) return
    let alive = true
    setLoading(true)
    fetchResource(key)
      .then((value) => alive && setData(value))
      .catch((err) => alive && setError(err))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [key])

  return { data: data ?? [], loading, error }
}
