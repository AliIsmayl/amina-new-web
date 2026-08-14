import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'amina-theme'
const ThemeContext = createContext({ theme: 'dark', toggle: () => {} })

/** Başlanğıc dəyər index.html-dəki skriptin qoyduğu atributdan oxunur. */
function readTheme() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* localStorage bağlıdırsa sadəcə yadda saxlanmır */
    }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
