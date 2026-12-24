import { useEffect, useState } from 'react'

/**
 * Detects whether the device supports a fine pointer (desktop mouse/trackpad)
 * and whether the user prefers reduced motion.
 */
export function usePointerCapability() {
  const [capability, setCapability] = useState({
    hasFinePointer: false,
    prefersReducedMotion: false,
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      setCapability({
        hasFinePointer: pointerQuery.matches,
        prefersReducedMotion: motionQuery.matches,
      })
    }

    update()
    pointerQuery.addEventListener('change', update)
    motionQuery.addEventListener('change', update)

    return () => {
      pointerQuery.removeEventListener('change', update)
      motionQuery.removeEventListener('change', update)
    }
  }, [])

  return capability
}
