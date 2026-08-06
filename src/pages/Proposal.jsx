import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'
import MovingButton from '../components/MovingButton'
import FloatingHearts from '../components/FloatingHearts'
import Sparkles from '../components/Sparkles'
import ConfettiAnimation from '../components/ConfettiAnimation'
import { setState } from '../utils/storage'
import { config } from '../config'

export default function Proposal() {
  const navigate = useNavigate()
  const [saidYes, setSaidYes] = useState(false)
  const [niceTry, setNiceTry] = useState(false)

  const onYes = () => {
    setState({ saidYes: true })
    setSaidYes(true)
  }

  // If she somehow taps NO before it escapes — playful toast, no dead end.
  const onNoCaught = () => {
    setNiceTry(true)
    setTimeout(() => setNiceTry(false), 2500)
  }

  useEffect(() => {
    if (!saidYes) return
    const t = setTimeout(() => navigate('/date'), 2600)
    return () => clearTimeout(t)
  }, [saidYes, navigate])

  return (
    <motion.section
      className="flex min-h-dvh flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <Sparkles />
      {saidYes && (
        <>
          <ConfettiAnimation />
          <FloatingHearts count={24} burst />
        </>
      )}

      <AnimatePresence mode="wait">
        {!saidYes ? (
          <motion.div
            key="question"
            className="glass w-full max-w-xl rounded-3xl px-6 py-14 sm:px-12"
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <motion.div
              className="mx-auto mb-6 w-fit text-5xl text-blush"
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <FaHeart />
            </motion.div>

            <h1 className="font-display text-3xl font-bold sm:text-5xl glow-text">
              {config.question}
            </h1>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={onYes}
                className="btn-primary rounded-full px-10 py-4 text-xl font-semibold"
              >
                YES ❤️
              </button>
              <MovingButton onCaught={onNoCaught} />
            </div>

            <AnimatePresence>
              {niceTry && (
                <motion.p
                  className="mt-8 text-white/80"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {config.niceTry}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
            className="glass max-w-xl rounded-3xl px-8 py-16"
          >
            <p className="text-6xl">🎉</p>
            <h2 className="font-display mt-6 text-3xl font-bold sm:text-4xl glow-text">
              {config.yesMessage}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
