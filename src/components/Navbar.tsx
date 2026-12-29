import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, siteConfig } from '@/data/portfolioData'
import { useActiveSection } from '@/hooks/useActiveSection'
import { usePointerCapability } from '@/hooks/usePointerCapability'
import { SILK_EASE, SILK_SPRING } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Navbar() {
  const sectionIds = useMemo(() => navLinks.map((item) => item.id), [])
  const activeId = useActiveSection(sectionIds)
  const { hasFinePointer, prefersReducedMotion } = usePointerCapability()
  const enableSpotlight = hasFinePointer && !prefersReducedMotion

  const navRef = useRef<HTMLElement | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Cursor-following radial light glow inside the center glass pill
  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)
  const glowOpacity = useMotionValue(0)
  const smoothX = useSpring(glowX, { stiffness: 320, damping: 32, mass: 0.5 })
  const smoothY = useSpring(glowY, { stiffness: 320, damping: 32, mass: 0.5 })
  const smoothOpacity = useSpring(glowOpacity, { stiffness: 260, damping: 30 })

  const innerSheen = useMotionTemplate`radial-gradient(125px circle at ${smoothX}px ${smoothY}px, oklch(1 0 0 / 0.14), oklch(0.86 0.08 242 / 0.06) 44%, transparent 72%)`
  const borderSheen = useMotionTemplate`radial-gradient(150px circle at ${smoothX}px ${smoothY}px, oklch(1 0 0 / 0.42), oklch(0.86 0.08 242 / 0.14) 40%, transparent 68%)`

  useEffect(() => {
    if (!enableSpotlight) {
      glowOpacity.set(0)
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      const el = navRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const isInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom

      if (isInside) {
        glowX.set(event.clientX - rect.left)
        glowY.set(event.clientY - rect.top)
        glowOpacity.set(1)
      } else {
        glowOpacity.set(0)
      }
    }

    const handlePointerLeave = () => {
      glowOpacity.set(0)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [enableSpotlight, glowOpacity, glowX, glowY])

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

  const indicatorTransition = prefersReducedMotion ? { duration: 0 } : SILK_SPRING

  return (
    <header className="sticky top-0 z-50 w-full px-6 py-4 md:px-10">
      {/* Subtle top edge scrim once scrolled so brand & CTA stay crisp over content */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-background/80 via-background/35 to-transparent transition-opacity duration-300',
          scrolled ? 'opacity-100' : 'opacity-0',
        )}
      />

      <div className="flex w-full items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
        {/* Far Left: Brand Wordmark (Playfair Display italic, no box or icon) */}
        <a
          href="#top"
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="justify-self-start whitespace-nowrap rounded-full py-1 text-2xl leading-none font-medium italic tracking-[-0.01em] text-foreground transition-colors duration-300 hover:text-accent-strong md:text-[1.85rem] lg:text-[2rem]"
          aria-label={`${siteConfig.name} — Back to top`}
        >
          {siteConfig.name}
        </a>

        {/* Center: Floating Liquid-Glass Navigation Pill */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className={cn(
            'glass-nav-pill relative hidden items-center justify-self-center gap-1 rounded-full px-1.5 py-1.5 backdrop-blur-xl transition-all duration-300 md:flex',
            scrolled && 'glass-nav-pill-scrolled',
          )}
        >
          {/* Masked sheen & cursor-following spotlight glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            {/* Static top hairline specular highlight */}
            <span className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            {enableSpotlight && (
              <motion.span
                style={{ background: innerSheen, opacity: smoothOpacity }}
                className="absolute inset-0 rounded-full"
              />
            )}
          </div>

          {/* Cursor-following 1px border specular highlight */}
          {enableSpotlight && (
            <motion.span
              aria-hidden="true"
              style={{ background: borderSheen, opacity: smoothOpacity }}
              className="glass-nav-border-glow pointer-events-none absolute -inset-px rounded-full p-px"
            />
          )}

          {navLinks.map((link) => {
            const isActive = activeId === link.id

            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 lg:px-4',
                  isActive ? 'text-foreground' : 'text-foreground/60 hover:text-foreground',
                )}
              >
                {link.label}

                {/* Minimal glowing hairline underline indicator for active section */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={indicatorTransition}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-accent/40 via-accent-strong to-accent/40 shadow-[0_0_8px_oklch(0.86_0.08_242/0.6)]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Far Right: Primary Pill CTA + Mobile Trigger */}
        <div className="flex items-center justify-self-end gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="group inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-foreground px-3.5 text-[13px] font-medium text-background shadow-[0_10px_28px_-12px_oklch(0.86_0.08_242/0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-accent-strong active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:px-4"
          >
            <span>Get in touch</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(
              'glass-nav-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground backdrop-blur-xl transition-all duration-200 hover:border-border-strong md:hidden',
              scrolled && 'glass-nav-pill-scrolled',
            )}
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
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-background/70 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: SILK_EASE }}
              className="glass-nav-pill glass-nav-pill-scrolled relative mx-auto mt-3 rounded-3xl p-2.5 backdrop-blur-xl md:hidden"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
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
                          'flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'text-foreground'
                            : 'text-foreground/60 hover:bg-white/[0.04] hover:text-foreground',
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent-strong shadow-[0_0_8px_oklch(0.86_0.08_242/0.65)]"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-2.5 border-t border-white/[0.09] pt-2.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center justify-between rounded-full px-4 py-2 text-xs text-muted transition-colors hover:bg-white/[0.04] hover:text-foreground"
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
