import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import Button from './ui/Button'
import { nav, site } from '../data'

/** Bir naviqasiya bəndi — alt menyusu varsa hover/fokusda açılır. */
function NavItem({ link }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = link.children
    ? link.children.some((c) => pathname.startsWith(c.href))
    : pathname === link.href

  if (!link.children) {
    return (
      <NavLink
        to={link.href}
        data-active={active}
        className={`link-underline text-sm font-medium transition-colors ${
          active ? 'text-accent-text' : 'text-fg-muted hover:text-fg'
        }`}
      >
        {link.label}
      </NavLink>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <Link
        to={link.href}
        data-active={active}
        aria-expanded={open}
        className={`link-underline flex items-center gap-1 text-sm font-medium transition-colors ${
          active ? 'text-accent-text' : 'text-fg-muted hover:text-fg'
        }`}
      >
        {link.label}
        <ChevronDown
          className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-0 pt-4"
          >
            <div className="border-line-subtle bg-card/95 rounded-card min-w-[15rem] border p-2 shadow-2xl shadow-black/30 backdrop-blur-xl">
              {link.children.map((child) => (
                <NavLink
                  key={child.href}
                  to={child.href}
                  className={({ isActive }) =>
                    `rounded-soft block px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-gold/10 text-accent-text'
                        : 'text-fg-muted hover:bg-elevated hover:text-fg'
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Marşrut dəyişəndə mobil menyu bağlanır
  useEffect(() => setMenuOpen(false), [pathname])

  // Menyu açıqkən arxa fon sürüşməsin
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-header-blur border-line-subtle border-b backdrop-blur-xl'
          : 'bg-header border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label={site.name}>
          <Logo className="size-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span className="leading-tight">
            <span className="text-fg block text-base font-bold tracking-[0.14em]">
              {site.short}
            </span>
            {/* Alt sətir dar ekranlarda gizlənir — loqo sıxılmasın */}
            <span className="text-fg-muted hidden text-[10px] tracking-[0.08em] sm:block">
              Milli İdman Növləri Assosiasiyası
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Əsas menyu">
          {nav.links.map((link) => (
            <NavItem key={link.href} link={link} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button to={nav.cta.href} size="sm" className="hidden sm:inline-flex">
            {nav.cta.label}
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            aria-expanded={menuOpen}
            className="rounded-soft border-line-subtle text-fg hover:border-gold grid size-9 place-items-center border transition-colors xl:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobil menyu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-line-subtle bg-base/98 overflow-hidden border-t backdrop-blur-xl xl:hidden"
          >
            <nav
              className="mx-auto max-h-[calc(100vh-4.5rem)] max-w-7xl overflow-y-auto px-5 py-6"
              aria-label="Mobil menyu"
            >
              {nav.links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                  className="border-line-subtle border-b py-1 last:border-0"
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `block py-3 text-base font-medium ${isActive ? 'text-accent-text' : 'text-fg'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                  {link.children && (
                    <div className="border-line pb-2 pl-4 border-l">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.href}
                          to={child.href}
                          className={({ isActive }) =>
                            `block py-2 text-sm ${isActive ? 'text-accent-text' : 'text-fg-muted'}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <Button to={nav.cta.href} className="mt-6 w-full" size="lg">
                {nav.cta.label}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
