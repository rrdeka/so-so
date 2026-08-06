import { useEffect, useState } from 'react'
import Confetti from 'react-confetti'

function useWindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return size
}

export default function ConfettiAnimation({ run = true }) {
  const { w, h } = useWindowSize()
  return (
    <Confetti
      width={w}
      height={h}
      numberOfPieces={run ? 220 : 0}
      recycle={run}
      gravity={0.12}
      colors={['#f472b6', '#a855f7', '#ec4899', '#ffffff', '#c4b5fd']}
      style={{ position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none' }}
    />
  )
}
