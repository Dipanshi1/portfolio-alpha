/**
 * Shared silky motion tokens used across sections so hovers, reveals,
 * and active indicators glide on a single consistent easing curve.
 */
export const SILK_EASE = [0.22, 1, 0.36, 1] as const

export const SILK_VIEWPORT = {
  once: true,
  amount: 'some' as const,
}

export const SILK_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 34,
  mass: 0.9,
}
