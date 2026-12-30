import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type Particle = {
  x: number
  y: number
  homeX: number
  homeY: number
  vx: number
  vy: number
  size: number
  opacity: number
  angle: number
  distance: number
  delay: number
}

function GlowingSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const hoveredRef = useRef(false)

  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current

    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')

    if (!ctx) return

    let animationId = 0
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let startTime = performance.now()

    const random = (min: number, max: number) => {
      return Math.random() * (max - min) + min
    }

    const createParticles = () => {
      particles = []

      const centerX = width / 2
      const centerY = height / 2

      const scale = Math.min(width, height) / 100

      const points: number[][] = [
        // Top diamond
        [50, 9],
        [72, 31],
        [64, 39],
        [50, 25],
        [36, 39],
        [28, 31],

        // Left diamond
        [12, 50],
        [23, 39],
        [34, 50],
        [23, 61],

        // Center diamond
        [50, 39],
        [61, 50],
        [50, 61],
        [39, 50],

        // Right diamond
        [66, 50],
        [77, 39],
        [88, 50],
        [77, 61],

        // Bottom diamond
        [28, 69],
        [36, 61],
        [50, 75],
        [64, 61],
        [72, 69],
        [50, 91],
      ]

      const polygons = [
        [0, 1, 2, 3, 4, 5],
        [6, 7, 8, 9],
        [10, 11, 12, 13],
        [14, 15, 16, 17],
        [18, 19, 20, 21, 22, 23],
      ]

      const insidePolygon = (
        x: number,
        y: number,
        polygon: number[][]
      ) => {
        let inside = false

        for (
          let i = 0, j = polygon.length - 1;
          i < polygon.length;
          j = i++
        ) {
          const xi = polygon[i][0]
          const yi = polygon[i][1]
          const xj = polygon[j][0]
          const yj = polygon[j][1]

          const intersect =
            yi > y !== yj > y &&
            x < ((xj - xi) * (y - yi)) / (yj - yi) + xi

          if (intersect) inside = !inside
        }

        return inside
      }

      const shapes = polygons.map((polygon) =>
        polygon.map((index) => points[index])
      )

      for (let x = 8; x <= 92; x += 1.65) {
        for (let y = 8; y <= 92; y += 1.65) {
          const isInside = shapes.some((shape) =>
            insidePolygon(x, y, shape)
          )

          if (!isInside) continue

          const homeX = centerX + (x - 50) * scale
          const homeY = centerY + (y - 50) * scale

          particles.push({
            x: homeX,
            y: homeY,
            homeX,
            homeY,
            vx: 0,
            vy: 0,
            size: random(0.65, 1.35) * scale,
            opacity: random(0.65, 1),
            angle: Math.atan2(
              homeY - centerY,
              homeX - centerX
            ),
            distance: random(15, 55) * scale,
            delay: random(0, 0.25),
          })
        }
      }
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()

      width = rect.width
      height = rect.height

      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      createParticles()
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      const elapsed = (time - startTime) / 1000

      // Continuous animation cycle
      const cycle = elapsed % 5

      let scatter = 0

      if (cycle < 0.8) {
        scatter = 0
      } else if (cycle < 1.8) {
        scatter = (cycle - 0.8) / 1
      } else if (cycle < 2.1) {
        scatter = 1
      } else if (cycle < 3.8) {
        scatter = 1 - (cycle - 2.1) / 1.7
      } else {
        scatter = 0
      }

      if (hoveredRef.current) {
        scatter = 1
      }

      if (reducedMotion) {
        scatter = 0
      }

      particles.forEach((particle) => {
        const spread = scatter * particle.distance

        const targetX =
          particle.homeX +
          Math.cos(particle.angle) * spread

        const targetY =
          particle.homeY +
          Math.sin(particle.angle) * spread

        const spring = scatter > 0.5 ? 0.055 : 0.075
        const friction = 0.82

        particle.vx += (targetX - particle.x) * spring
        particle.vy += (targetY - particle.y) * spring

        particle.vx *= friction
        particle.vy *= friction

        particle.x += particle.vx
        particle.y += particle.vy

        ctx.beginPath()

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        )

        ctx.fillStyle = `rgba(240, 185, 11, ${particle.opacity})`

        ctx.shadowBlur = 8
        ctx.shadowColor = '#F0B90B'

        ctx.fill()
      })

      ctx.shadowBlur = 0

      animationId = requestAnimationFrame(animate)
    }

    resize()

    startTime = performance.now()

    const observer = new ResizeObserver(resize)

    observer.observe(container)

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()
    }
  }, [reducedMotion])

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoveredRef.current = true
      }}
      onMouseLeave={() => {
        hoveredRef.current = false
      }}
      className="relative h-full w-full cursor-pointer"
      aria-label="Animated BNB particle logo"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  )
}

export default GlowingSphere