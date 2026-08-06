import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa'
import { useMusic } from '../hooks/useMusic'

export default function MusicPlayer() {
  const { playing, volume, setVolume, toggle } = useMusic()
  const [showSlider, setShowSlider] = useState(false)

  return (
    <div
      className="fixed right-4 top-4 z-40 flex items-center gap-2"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      <AnimatePresence>
        {showSlider && playing && (
          <motion.input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 accent-pink-400"
            aria-label="Music volume"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
          />
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Mute music' : 'Play music'}
        className="glass flex h-11 w-11 items-center justify-center rounded-full text-blush transition-transform hover:scale-110"
      >
        {playing ? <FaVolumeUp /> : <FaVolumeMute />}
      </button>
    </div>
  )
}
