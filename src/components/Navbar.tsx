import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, siteConfig } from '@/data/portfolioData'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'

const NAV_EASE = [0.22, 1, 0.36, 1] as const

export function Navbar() {
  const sectionIds = useMemo(() => navLinks.map((item) => item.id), [])
  const activeId = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6">
      <div
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3.5 transition-all duration-300 sm:px-5',
          scrolled
            ? 'glass-panel border-border-strong/80 shadow-[0_14px_40px_-16px_oklch(0_0_0/0.75)]'
            : 'border border-transparent bg-transparent',
        )}
      >
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 text-sm font-medium tracking-tight text-foreground"
          aria-label={`${siteConfig.name} — Back to top`}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-elevated font-mono text-[11px] font-semibold tracking-wider text-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.16)] transition-colors group-hover:border-accent/50 group-hover:text-accent">
            {siteConfig.monogram}
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                  isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-border bg-white/[0.06] shadow-[inset_0_1px_0_oklch(1_0_0/0.1)]"
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-foreground px-3.5 text-[13px] font-medium text-background transition-all duration-200 hover:bg-accent-strong active:scale-[0.98]"
          >
            <span>Book a call</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-foreground md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-background/70 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: NAV_EASE }}
              className="glass-panel-solid mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? 'true' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'border border-border bg-white/[0.06] text-foreground'
                            : 'text-muted hover:bg-white/[0.04] hover:text-foreground',
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-3 border-t border-border pt-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs text-muted hover:text-foreground"
                >
                  <span>{siteConfig.email}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Email
                  </span>
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
