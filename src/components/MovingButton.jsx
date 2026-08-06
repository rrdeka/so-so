import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { config } from '../config'

const MAX_ESCAPES = 10

// The NO button. Runs away on hover (desktop) and touch (mobile),
// changes its label every escape, and gives up after MAX_ESCAPES.
export default function MovingButton({ onCaught }) {
  const btnRef = useRef(null)
  const [escapes, setEscapes] = useState(0)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [rotate, setRotate] = useState(0)
  const gone = escapes >= MAX_ESCAPES

  const escape = () => {
    if (gone) return
    const btn = btnRef.current
    if (!btn) return

    const rect = btn.getBoundingClientRect()
    const pad = 16
    const maxX = window.innerWidth - rect.width - pad
    const maxY = window.innerHeight - rect.height - pad

    // Pick a random spot in the viewport, far enough from where it is now
    // that the jump reads as "it ran away", then convert to a relative offset.
    let targetX, targetY, tries = 0
    do {
      targetX = pad + Math.random() * (maxX - pad)
      targetY = pad + Math.random() * (maxY - pad)
      tries++
    } while (
      Math.hypot(targetX - rect.left, targetY - rect.top) < 150 &&
      tries < 10
    )

    setPos((p) => ({
      x: p.x + (targetX - rect.left),
      y: p.y + (targetY - rect.top),
    }))
    setRotate((Math.random() - 0.5) * 24)
    setEscapes((e) => e + 1)
  }

  return (
    <AnimatePresence>
      {!gone && (
        <motion.button
          ref={btnRef}
          type="button"
          className="glass rounded-full px-8 py-4 text-lg font-medium text-white/90"
          animate={{ x: pos.x, y: pos.y, rotate }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          onMouseEnter={escape}
          onTouchStart={(e) => {
            e.preventDefault()
            escape()
          }}
          onClick={onCaught}
        >
          {config.noLabels[Math.min(escapes, config.noLabels.length - 1)]}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
