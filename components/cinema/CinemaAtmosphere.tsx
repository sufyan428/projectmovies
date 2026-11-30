import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

export default function CinemaAtmosphere() {
  const [showCurtain, setShowCurtain] = useState(false)
  const [count, setCount] = useState(3)
  const [hasMouse, setHasMouse] = useState(false)

  const mouseX = useMotionValue(-600)
  const mouseY = useMotionValue(-600)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 })

  const triggerIntro = () => {
    setCount(3)
    setShowCurtain(true)
  }

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReduced && typeof window !== 'undefined') {
      const seen = sessionStorage.getItem('highzone_curtain_seen')
      if (!seen && window.location.pathname === '/') {
        sessionStorage.setItem('highzone_curtain_seen', '1')
        triggerIntro()
      }
    }

    const onReplay = () => triggerIntro()
    window.addEventListener('highzone:replay-intro', onReplay)

    const onMove = (e: MouseEvent) => {
      if (!hasMouse) setHasMouse(true)
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('highzone:replay-intro', onReplay)
      window.removeEventListener('mousemove', onMove)
    }
  }, [hasMouse, mouseX, mouseY])

  useEffect(() => {
    if (!showCurtain) return
    const t1 = setTimeout(() => setCount(2), 340)
    const t2 = setTimeout(() => setCount(1), 680)
    const t3 = setTimeout(() => setShowCurtain(false), 1150)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [showCurtain])

  return (
    <>
      {/* Interactive Carbon-Arc Projector Spotlight */}
      {hasMouse && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 hidden lg:block overflow-hidden"
        >
          <motion.div
            style={{
              x: smoothX,
              y: smoothY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="w-[540px] h-[540px] rounded-full opacity-[0.08]"
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(244,242,236,0.9) 0%, rgba(156,194,255,0.35) 35%, transparent 70%)',
              }}
            />
          </motion.div>
        </motion.div>
      )}

      {/* Subtle 35mm Celluloid Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -inset-[10%] z-40 opacity-[0.045] mix-blend-overlay hz-film-grain"
      />

      {/* Old-Cinema 35mm Countdown Leader & Futuristic Shutter Opening Curtain */}
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050507] overflow-hidden"
          >
            {/* Top & Bottom Cinema Shutter Blades */}
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
              className="absolute top-0 inset-x-0 h-1/2 bg-[#050507] border-b border-white/10"
            />
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: '100%', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
              className="absolute bottom-0 inset-x-0 h-1/2 bg-[#050507] border-t border-white/10"
            />

            {/* Vintage 35mm Sprocket Rails Left & Right */}
            <div className="pointer-events-none absolute inset-y-0 left-4 w-3 border-x border-white/10 opacity-40" />
            <div className="pointer-events-none absolute inset-y-0 right-4 w-3 border-x border-white/10 opacity-40" />

            {/* Horizontal Anamorphic Optical Flare */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: [0, 0.9, 0.45] }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 hz-anamorphic-streak"
            />

            {/* 35mm Leader Crosshair & Countdown Dial */}
            <motion.div
              exit={{ scale: 1.25, opacity: 0, transition: { duration: 0.3 } }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
                {/* Outer Ring */}
                <div className="absolute inset-0 rounded-full border border-[#f4f2ec]/25" />
                <div className="absolute inset-4 rounded-full border border-[#f4f2ec]/40" />
                {/* Rotating Radar Sweep */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.95, ease: 'linear', repeat: Infinity }}
                  className="absolute inset-2 rounded-full"
                  style={{
                    background:
                      'conic-gradient(from 0deg, rgba(230,50,58,0.45) 0deg, transparent 70deg, transparent 360deg)',
                  }}
                />
                {/* Crosshairs */}
                <div className="absolute inset-x-0 top-1/2 h-px bg-[#f4f2ec]/25" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-[#f4f2ec]/25" />

                {/* Countdown Numeral */}
                <motion.span
                  key={count}
                  initial={{ scale: 0.72, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ scale: 1.18, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="font-display text-6xl sm:text-7xl font-extrabold text-[#f4f2ec] tracking-tighter"
                >
                  {count}
                </motion.span>
              </div>

              <div className="mt-7 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#989aa3]">
                <span className="w-2 h-2 rounded-full bg-[#e6323a] animate-pulse" />
                <span>HIGHZONE PROJECTION ROOM</span>
                <span className="text-[#616470]">/ 35MM</span>
              </div>

              <button
                type="button"
                onClick={() => setShowCurtain(false)}
                className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#616470] hover:text-[#f4f2ec] transition-colors"
              >
                Skip Intro
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
