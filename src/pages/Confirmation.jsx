import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaCalendarAlt, FaClock, FaHeart } from 'react-icons/fa'
import ConfettiAnimation from '../components/ConfettiAnimation'
import FloatingHearts from '../components/FloatingHearts'
import Sparkles from '../components/Sparkles'
import { getState } from '../utils/storage'

function useCountdown(targetISO) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = new Date(targetISO).getTime() - now
  if (diff <= 0) return null
  const d = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return { d, h, m, s }
}

function Row({ icon: Icon, label, value }) {
  if (!value) return null
  return (
    <div className="flex items-start gap-4 rounded-xl bg-white/5 px-4 py-3 text-left">
      <Icon className="mt-1 shrink-0 text-blush" />
      <div>
        <p className="text-xs uppercase tracking-widest text-white/45">{label}</p>
        <p className="mt-0.5 text-white/90">{value}</p>
      </div>
    </div>
  )
}

export default function Confirmation() {
  const { details } = getState()
  const [confettiOn, setConfettiOn] = useState(true)
  const countdown = useCountdown(details.dateISO)

  // Let the confetti celebrate, then settle down so the page stays elegant.
  useEffect(() => {
    const t = setTimeout(() => setConfettiOn(false), 7000)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.section
      className="flex min-h-dvh flex-col items-center justify-center px-6 py-12 text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <ConfettiAnimation run={confettiOn} />
      <FloatingHearts count={16} />
      <Sparkles />

      <motion.div
        className="glass w-full max-w-lg rounded-3xl px-6 py-10 sm:px-10"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }}
      >
        <motion.div
          className="mx-auto w-fit text-5xl text-blush"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaHeart />
        </motion.div>

        <h1 className="font-display mt-5 text-3xl font-bold sm:text-4xl glow-text">
          It's a date! 💕
        </h1>
        <p className="mt-2 text-white/60">Screenshot this — it's officially ours.</p>

        <div className="mt-8 space-y-3">
          <Row icon={FaCalendarAlt} label="Date" value={details.dateText} />
          <Row icon={FaClock} label="Time" value={details.timeText || "It's a surprise ✨"} />
        </div>

        {countdown && (
          <div className="mt-8">
            <p className="text-xs uppercase tracking-widest text-white/45">Counting down</p>
            <div className="mt-3 flex justify-center gap-3">
              {[
                [countdown.d, 'days'],
                [countdown.h, 'hrs'],
                [countdown.m, 'min'],
                [countdown.s, 'sec'],
              ].map(([v, unit]) => (
                <div key={unit} className="glass w-16 rounded-xl py-2">
                  <p className="font-display text-2xl font-bold text-blush">{v}</p>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">{unit}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-sm text-white/50">See you there ❤️</p>
      </motion.div>
    </motion.section>
  )
}
