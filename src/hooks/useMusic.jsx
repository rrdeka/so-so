import { createContext, useContext, useEffect, useRef, useState } from 'react'

// Soft generative piano, synthesized with the Web Audio API — no audio file,
// nothing to download, and it can't violate autoplay policies because it only
// ever starts from a user gesture (the "Open My Heart" button or the player).

const MusicContext = createContext(null)

// A gentle Am–F–C–G arpeggio, two octaves, ~72bpm feel.
const STEP = 0.62
const PATTERN = [
  220.0, 261.63, 329.63, 440.0, // A minor
  174.61, 220.0, 261.63, 349.23, // F major
  130.81, 196.0, 261.63, 329.63, // C major
  196.0, 246.94, 293.66, 392.0, // G major
]

export function MusicProvider({ children }) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.6)
  const ctxRef = useRef(null)
  const masterRef = useRef(null)
  const timerRef = useRef(null)
  const stepRef = useRef(0)
  const nextTimeRef = useRef(0)

  const playNote = (freq, time) => {
    const ctx = ctxRef.current
    const dur = STEP * 3.2

    // two slightly detuned layers = warm, piano-ish tone
    ;[
      { type: 'sine', gain: 0.5, detune: 0 },
      { type: 'triangle', gain: 0.12, detune: 5 },
    ].forEach(({ type, gain, detune }) => {
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      osc.type = type
      osc.frequency.value = freq
      osc.detune.value = detune
      env.gain.setValueAtTime(0, time)
      env.gain.linearRampToValueAtTime(gain, time + 0.03)
      env.gain.exponentialRampToValueAtTime(0.001, time + dur)
      osc.connect(env)
      env.connect(masterRef.current)
      osc.start(time)
      osc.stop(time + dur + 0.1)
    })
  }

  const schedule = () => {
    const ctx = ctxRef.current
    if (!ctx) return
    // keep ~1.2s of notes queued ahead of the clock
    while (nextTimeRef.current < ctx.currentTime + 1.2) {
      const step = stepRef.current
      playNote(PATTERN[step % PATTERN.length], nextTimeRef.current)
      // shimmer: echo the note an octave up, quietly, on off-beats
      if (step % 2 === 1) {
        playNote(PATTERN[step % PATTERN.length] * 2, nextTimeRef.current + STEP * 0.5)
      }
      stepRef.current = step + 1
      nextTimeRef.current += STEP
    }
  }

  const start = () => {
    if (playing) return
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      const master = ctx.createGain()
      master.gain.value = volume * 0.25

      // soft echo for space
      const delay = ctx.createDelay()
      delay.delayTime.value = STEP * 1.5
      const feedback = ctx.createGain()
      feedback.gain.value = 0.3
      master.connect(delay)
      delay.connect(feedback)
      feedback.connect(delay)
      delay.connect(ctx.destination)
      master.connect(ctx.destination)

      ctxRef.current = ctx
      masterRef.current = master
    }
    ctxRef.current.resume()
    nextTimeRef.current = ctxRef.current.currentTime + 0.1
    schedule()
    timerRef.current = setInterval(schedule, 300)
    setPlaying(true)
  }

  const stop = () => {
    clearInterval(timerRef.current)
    ctxRef.current?.suspend()
    setPlaying(false)
  }

  const toggle = () => (playing ? stop() : start())

  useEffect(() => {
    if (masterRef.current) masterRef.current.gain.value = volume * 0.25
  }, [volume])

  useEffect(() => () => clearInterval(timerRef.current), [])

  return (
    <MusicContext.Provider value={{ playing, volume, setVolume, start, stop, toggle }}>
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  return useContext(MusicContext)
}
