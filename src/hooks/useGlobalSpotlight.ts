import { useEffect } from 'react'
import { usePointerCapability } from '@/hooks/usePointerCapability'

const PROXIMITY_PX = 120

/**
 * Single delegated pointer listener that drives CSS custom properties
 * (--spot-x, --spot-y, data-spot-active) on every `.spotlight-card`
 * without per-card listeners, React re-renders, or jsx-a11y warnings.
 *
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function useGlobalSpotlight() {
  const { hasFinePointer, prefersReducedMotion } = usePointerCapability()
  const enabled = hasFinePointer && !prefersReducedMotion

  useEffect(() => {
    if (typeof window === 'undefined') return

    const clearAll = () => {
      const active = document.querySelectorAll<HTMLElement>('.spotlight-card[data-spot-active]')
      for (const el of active) {
        delete el.dataset.spotActive
      }
    }

    if (!enabled) {
      clearAll()
      return
    }

    let rafId = 0
    let lastX = -9999
    let lastY = -9999

    const update = () => {
      rafId = 0
      const cards = document.querySelectorAll<HTMLElement>('.spotlight-card')

      for (const card of cards) {
        const rect = card.getBoundingClientRect()
        const isNear =
          lastX >= rect.left - PROXIMITY_PX &&
          lastX <= rect.right + PROXIMITY_PX &&
          lastY >= rect.top - PROXIMITY_PX &&
          lastY <= rect.bottom + PROXIMITY_PX

        if (isNear) {
          card.style.setProperty('--spot-x', `${lastX - rect.left}px`)
          card.style.setProperty('--spot-y', `${lastY - rect.top}px`)
          card.dataset.spotActive = 'true'
        } else if (card.dataset.spotActive) {
          delete card.dataset.spotActive
        }
      }
    }

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      lastX = event.clientX
      lastY = event.clientY
      scheduleUpdate()
    }

    const onPointerLeave = () => {
      lastX = -9999
      lastY = -9999
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
      clearAll()
    }

    const onScroll = () => {
      if (lastX > -9000) {
        scheduleUpdate()
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('pointerleave', onPointerLeave)
      clearAll()
    }
  }, [enabled])
}
