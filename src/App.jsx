import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Background from './components/Background'
import MusicPlayer from './components/MusicPlayer'
import { getState } from './utils/storage'

const Landing = lazy(() => import('./pages/Landing'))
const Proposal = lazy(() => import('./pages/Proposal'))
const DateSelection = lazy(() => import('./pages/DateSelection'))
const Confirmation = lazy(() => import('./pages/Confirmation'))

// Keeps deep links honest: you can't land on /confirmed without saying yes first.
function Guard({ need, children }) {
  const state = getState()
  if (need === 'yes' && !state.saidYes) return <Navigate to="/" replace />
  if (need === 'details' && !state.details) return <Navigate to="/" replace />
  return children
}

function Loader() {
  return (
    <div className="flex h-full items-center justify-center">
      <span className="animate-pulse text-3xl">❤️</span>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <Background />
      <MusicPlayer />
      <main className="relative z-10 min-h-dvh">
        <Suspense fallback={<Loader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Landing />} />
              <Route path="/proposal" element={<Proposal />} />
              <Route
                path="/date"
                element={
                  <Guard need="yes">
                    <DateSelection />
                  </Guard>
                }
              />
              <Route
                path="/confirmed"
                element={
                  <Guard need="details">
                    <Confirmation />
                  </Guard>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
    </div>
  )
}
