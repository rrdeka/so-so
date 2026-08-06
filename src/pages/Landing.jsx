import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import Typewriter from '../components/Typewriter'
import FloatingHearts from '../components/FloatingHearts'
import Sparkles from '../components/Sparkles'
import { useMusic } from '../hooks/useMusic'
import { config } from '../config'

export default function Landing() {
  const navigate = useNavigate()
  const { start } = useMusic()
  const [typed, setTyped] = useState(false)

  const openHeart = () => {
    start() // first user gesture — the perfect moment for the music to begin
    navigate('/proposal')
  }

  return (
    <motion.section
      className="flex min-h-dvh flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <FloatingHearts count={10} />
      <Sparkles />

      <div className="glass max-w-xl rounded-3xl px-6 py-12 sm:px-12">
        <Typewriter lines={config.greeting(config.herName)} onDone={() => setTyped(true)} />

        <motion.button
          type="button"
          onClick={openHeart}
          className="btn-primary mt-10 inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-semibold"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={typed ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          Open My Heart <FaHeart className="animate-pulse" />
        </motion.button>
      </div>
    </motion.section>
  )
}
