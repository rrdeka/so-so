import { useEffect, useState } from 'react'

// Types `lines` one after another; calls onDone after the last line settles.
export default function Typewriter({ lines, speed = 55, linePause = 700, onDone }) {
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    if (lineIdx >= lines.length) {
      onDone?.()
      return
    }
    const line = lines[lineIdx]
    if (charIdx < line.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setLineIdx((l) => l + 1)
      setCharIdx(0)
    }, linePause)
    return () => clearTimeout(t)
  }, [lineIdx, charIdx, lines, speed, linePause, onDone])

  return (
    <div className="space-y-3">
      {lines.map((line, i) => {
        if (i > lineIdx) return null
        const text = i < lineIdx ? line : line.slice(0, charIdx)
        const active = i === lineIdx
        return (
          <p
            key={i}
            className={
              i === 0
                ? 'font-display text-3xl font-bold sm:text-5xl glow-text'
                : 'text-lg text-white/85 sm:text-2xl'
            }
          >
            {text}
            {active && <span className="ml-0.5 animate-pulse text-blush">|</span>}
          </p>
        )
      })}
    </div>
  )
}
