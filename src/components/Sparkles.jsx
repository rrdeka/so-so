import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Tiny glowing sparks scattered around, gently popping in and out.
export default function Sparkles({ count = 18 }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 47) % 100}%`,
        top: `${(i * 29) % 100}%`,
        delay: (i % 9) * 0.5,
        size: 3 + (i % 4),
      })),
    [count]
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-10" aria-hidden="true">
      {sparks.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            background: 'radial-gradient(circle, #fff 0%, #f472b6 60%, transparent 100%)',
            boxShadow: '0 0 8px 2px rgba(244,114,182,0.6)',
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.3, 0.4] }}
          transition={{ duration: 2.6, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
