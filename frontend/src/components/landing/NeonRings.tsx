import type { CSSProperties } from 'react'
import './NeonRings.css'

export default function NeonRings() {
  return (
    <div className="neon-rings-container">
      <div className="neon-rings-glow" />

      <div className="neon-rings-scene">
        {Array.from({ length: 21 }, (_, i) => (
          <div
            key={i}
            className="neon-circle"
            style={
              {
                '--i': i,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  )
}