import { useEffect, useState } from 'react'

type CursorParticle = {
  id: number
  x: number
  y: number
  size: number
  duration: number
}

export function CursorParticles() {
  const [particles, setParticles] = useState<CursorParticle[]>([])

  useEffect(() => {
    let particleId = 0
    let lastCreatedAt = 0

    const handlePointerMove = (event: PointerEvent) => {
      const now = Date.now()

      if (now - lastCreatedAt < 24) {
        return
      }

      lastCreatedAt = now

      const newParticle: CursorParticle = {
        id: particleId++,
        x: event.clientX,
        y: event.clientY,
        size: Math.random() * 6 + 4,
        duration: Math.random() * 500 + 500,
      }

      setParticles((currentParticles) => [
        ...currentParticles.slice(-28),
        newParticle,
      ])

      window.setTimeout(() => {
        setParticles((currentParticles) =>
          currentParticles.filter((particle) => particle.id !== newParticle.id),
        )
      }, newParticle.duration)
    }

    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="cursor-particle"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}ms`,
          }}
        />
      ))}
    </div>
  )
}