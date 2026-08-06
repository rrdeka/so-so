import { useMemo } from 'react'
import { motion } from 'framer-motion'

const HEARTS = ['❤️', '💜', '💖', '💕', '✨']

// Hearts drifting up from the bottom of the screen.
// `burst` mode = denser, faster (for the YES moment).
export default function FloatingHearts({ count = 14, burst = false }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 61) % 100}%`,
        size: 14 + ((i * 11) % 22),
        delay: (i % count) * (burst ? 0.12 : 0.9),
        duration: burst ? 3.5 + (i % 3) : 8 + (i % 6),
        emoji: HEARTS[i % HEARTS.length],
        drift: ((i % 5) - 2) * 30,
      })),
    [count, burst]
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute select-none"
          style={{ left: h.left, bottom: -40, fontSize: h.size }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-110vh', x: h.drift, opacity: [0, 0.9, 0.9, 0], rotate: h.drift }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {h.emoji}
        </motion.span>
      ))}
    </div>
  )
}
