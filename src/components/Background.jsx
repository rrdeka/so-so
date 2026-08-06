import { useMemo } from 'react'

// Night sky: aurora gradient blobs + a field of twinkling stars.
// Pure CSS animations so it costs almost nothing at runtime.
export default function Background() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: `${(i * 37.7) % 100}%`,
        top: `${(i * 53.3) % 100}%`,
        size: 1 + ((i * 7) % 3),
        delay: `${(i % 10) * 0.6}s`,
        duration: `${2.5 + (i % 5)}s`,
      })),
    []
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* base night gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1e1039_0%,#0b0716_55%,#06040d_100%)]" />

      {/* aurora blobs */}
      <div className="absolute -top-32 -left-32 h-[55vmax] w-[55vmax] rounded-full bg-iris/30 blur-[120px] animate-pulse-slow" />
      <div
        className="absolute -bottom-40 -right-24 h-[50vmax] w-[50vmax] rounded-full bg-blush/20 blur-[130px] animate-pulse-slow"
        style={{ animationDelay: '1.5s' }}
      />
      <div
        className="absolute top-1/3 left-1/2 h-[35vmax] w-[35vmax] -translate-x-1/2 rounded-full bg-orchid/20 blur-[110px] animate-pulse-slow"
        style={{ animationDelay: '3s' }}
      />

      {/* stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            opacity: 0.7,
            animation: `pulse ${s.duration} ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  )
}
