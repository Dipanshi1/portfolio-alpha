import { useEffect, useRef } from 'react'
import { usePointerCapability } from '@/hooks/usePointerCapability'

/**
 * Lightweight HTML5 Canvas spotlight effect.
 * - Responds smoothly to pointer movement with damped interpolation on desktop
 * - Renders a restrained translucent illumination + subtle ambient grid highlight
 * - Gracefully degrades to a static CSS ambient glow on touch or reduced-motion devices
 */
export function CanvasSpotlight() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { hasFinePointer, prefersReducedMotion } = usePointerCapability()
  const isInteractive = hasFinePointer && !prefersReducedMotion

  useEffect(() => {
    if (!isInteractive) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const target = { x: width * 0.5, y: height * 0.28, active: 0 }
    const current = { x: width * 0.5, y: height * 0.28, active: 0.38 }

    let rafId = 0
    let isRunning = true

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handlePointerMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      target.active = 1
    }

    const handlePointerLeave = () => {
      target.active = 0.22
    }

    const handleVisibility = () => {
      if (document.hidden) {
        isRunning = false
        cancelAnimationFrame(rafId)
      } else if (!isRunning) {
        isRunning = true
        rafId = requestAnimationFrame(render)
      }
    }

    const dotSpacing = 44

    const render = () => {
      if (!isRunning) return

      current.x += (target.x - current.x) * 0.085
      current.y += (target.y - current.y) * 0.085
      current.active += (target.active - current.active) * 0.06

      ctx.clearRect(0, 0, width, height)

      // Primary soft glacial spotlight
      const radius = Math.max(360, Math.min(640, width * 0.42))
      const primary = ctx.createRadialGradient(
        current.x,
        current.y,
        0,
        current.x,
        current.y,
        radius,
      )
      primary.addColorStop(0, `rgba(148, 197, 255, ${(0.125 * current.active).toFixed(4)})`)
      primary.addColorStop(0.38, `rgba(130, 178, 240, ${(0.055 * current.active).toFixed(4)})`)
      primary.addColorStop(0.7, `rgba(120, 155, 220, ${(0.018 * current.active).toFixed(4)})`)
      primary.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.fillStyle = primary
      ctx.fillRect(0, 0, width, height)

      // Crisp micro dot-grid revealed softly inside spotlight radius
      const revealRadius = 260
      const startX = Math.floor((current.x - revealRadius) / dotSpacing) * dotSpacing
      const endX = Math.ceil((current.x + revealRadius) / dotSpacing) * dotSpacing
      const startY = Math.floor((current.y - revealRadius) / dotSpacing) * dotSpacing
      const endY = Math.ceil((current.y + revealRadius) / dotSpacing) * dotSpacing

      for (let gx = startX; gx <= endX; gx += dotSpacing) {
        for (let gy = startY; gy <= endY; gy += dotSpacing) {
          const dx = gx - current.x
          const dy = gy - current.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < revealRadius) {
            const falloff = 1 - dist / revealRadius
            const alpha = falloff * falloff * 0.22 * current.active
            if (alpha > 0.006) {
              ctx.fillStyle = `rgba(210, 228, 255, ${alpha.toFixed(4)})`
              ctx.fillRect(gx - 0.75, gy - 0.75, 1.5, 1.5)
            }
          }
        }
      }

      rafId = requestAnimationFrame(render)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibility)

    target.active = 0.48
    rafId = requestAnimationFrame(render)

    return () => {
      isRunning = false
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [isInteractive])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Dark forest sunbeams wallpaper layer (place file at public/images/wallpaper.jpg) */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat opacity-[0.32]"
        style={{
          backgroundImage: "url('/images/wallpaper.jpg')",
          backgroundPosition: 'center 25%',
        }}
      />

      {/* Dark translucent readability overlay preserving typography contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/25 to-background/70" />

      {/* Static architectural backdrop & subtle grid (serves as fallback for touch/reduced-motion) */}
      <div className="ambient-grid absolute inset-0" />

      {/* Top atmospheric rim glow */}
      <div
        className="absolute -top-48 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(closest-side, oklch(0.76 0.095 245 / 0.14), oklch(0.68 0.07 265 / 0.04) 60%, transparent 100%)',
        }}
      />

      {isInteractive && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-95" />
      )}
    </div>
  )
}
