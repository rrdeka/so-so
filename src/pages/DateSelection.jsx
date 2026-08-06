import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DatePicker from 'react-datepicker'
import { FaCalendarAlt, FaClock, FaHeart } from 'react-icons/fa'
import Sparkles from '../components/Sparkles'
import { setState } from '../utils/storage'
import { sendNotification } from '../services/notify'

const inputClass =
  'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-blush/60 focus:bg-white/10'

function Field({ icon: Icon, label, optional, children }) {
  return (
    <label className="block text-left">
      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
        <Icon className="text-blush" />
        {label}
        {optional && <em className="text-xs font-normal text-white/40">optional</em>}
      </span>
      {children}
    </label>
  )
}

export default function DateSelection() {
  const navigate = useNavigate()
  const [date, setDate] = useState(null)
  const [time, setTime] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const ready = Boolean(date)

  const confirm = async () => {
    if (!ready || submitting) return
    setSubmitting(true)

    // No time picked = an all-day promise; the day itself is what matters.
    const when = new Date(date)
    when.setHours(time ? time.getHours() : 0, time ? time.getMinutes() : 0, 0, 0)

    const details = {
      dateISO: when.toISOString(),
      // local calendar day, immune to UTC conversion (for the all-day event link)
      dateYMD: [
        when.getFullYear(),
        String(when.getMonth() + 1).padStart(2, '0'),
        String(when.getDate()).padStart(2, '0'),
      ].join('-'),
      dateText: when.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      timeText: time
        ? when.toLocaleTimeString(undefined, {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })
        : '',
    }

    setState({ details })
    // Fire-and-forget: the email is a bonus, the moment is the point.
    sendNotification(details)
    navigate('/confirmed')
  }

  return (
    <motion.section
      className="flex min-h-dvh flex-col items-center justify-center px-6 py-12 text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <Sparkles count={12} />

      <motion.div
        className="glass w-full max-w-lg rounded-3xl px-6 py-10 sm:px-10"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
      >
        <h1 className="font-display text-2xl font-bold sm:text-3xl glow-text">
          Pick our perfect moment ✨
        </h1>
        <p className="mt-2 text-white/60">When should I come sweep you off your feet?</p>

        <div className="mt-8 space-y-5">
          <Field icon={FaCalendarAlt} label="Date">
            <DatePicker
              selected={date}
              onChange={setDate}
              minDate={new Date()}
              dateFormat="EEEE, MMMM d, yyyy"
              placeholderText="Choose a day…"
              className={inputClass}
              wrapperClassName="w-full"
            />
          </Field>

          <Field icon={FaClock} label="Time" optional>
            <DatePicker
              selected={time}
              onChange={setTime}
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={15}
              timeCaption="Time"
              dateFormat="h:mm aa"
              placeholderText="Surprise me…"
              className={inputClass}
              wrapperClassName="w-full"
            />
          </Field>
        </div>

        <motion.button
          type="button"
          onClick={confirm}
          disabled={!ready || submitting}
          className="btn-primary mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-semibold disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          whileTap={ready ? { scale: 0.97 } : {}}
        >
          Confirm Date <FaHeart />
        </motion.button>
      </motion.div>
    </motion.section>
  )
}
