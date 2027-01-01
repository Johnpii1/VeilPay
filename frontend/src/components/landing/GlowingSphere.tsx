import { useEffect, useRef } from 'react'

export default function GoldSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let width = 0
    let height = 0
    let visible = true
    let rotation = 0
    let lastTime = 0

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const count = 5000
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    const particles = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const angle = goldenAngle * i

      return {
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
        size: 0.5 + (i % 5) * 0.1,
      }
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = rect.width
      height = rect.height

      canvas.width = width * dpr
      canvas.height = height * dpr

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    const draw = (time: number) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 1000, 0.05)
        : 0

      lastTime = time

      if (!visible) {
        animationId = requestAnimationFrame(draw)
        return
      }

      if (!reducedMotion.matches) {
        rotation += delta * 0.035
      }

      const radius = Math.min(width, height) * 0.43
      const centerX = width / 2
      const centerY = height / 2

      ctx.clearRect(0, 0, width, height)

      // Soft ambient gold lighting
      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.25,
        centerX,
        centerY,
        radius * 1.2
      )

      glow.addColorStop(0, 'rgba(240, 185, 11, 0.025)')
      glow.addColorStop(0.65, 'rgba(240, 185, 11, 0.055)')
      glow.addColorStop(1, 'rgba(240, 185, 11, 0)')

      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      const cos = Math.cos(rotation)
      const sin = Math.sin(rotation)

      for (const p of particles) {
        const x = p.x * cos - p.z * sin
        const z = p.x * sin + p.z * cos

        // Only show the front surface.
        if (z < 0) continue

        const px = centerX + x * radius
        const py = centerY + p.y * radius

        const depth = Math.max(0, z)

        // Soft lighting from the upper left.
        const light = Math.max(
          0.15,
          Math.min(1, 0.65 - p.y * 0.35 - x * 0.15)
        )

        const opacity = (0.2 + depth * 0.45) * light
        const size = p.size * (0.8 + depth * 0.3)

        ctx.beginPath()
        ctx.arc(px, py, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 204, 80, ${opacity})`
        ctx.fill()
      }

      animationId = requestAnimationFrame(draw)
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      }
    )

    visibilityObserver.observe(canvas)

    animationId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  return (
    <div className="relative flex w-full items-center justify-center">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="aspect-square w-full max-w-[560px]"
      />
    </div>
  )
}