import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { markSiteIntroViewed } from '../../utils/introState.js'

export default function SiteIntro({ onComplete }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(
      () => {
        markSiteIntroViewed()
        onComplete()
      },
      reducedMotion ? 180 : 1050,
    )

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete, reducedMotion])

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#2c1308] text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: '-4%' }}
      transition={{ duration: reducedMotion ? 0.12 : 0.32, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-label="Shri Vishwakarma Jewellers is opening"
    >
      <motion.div
        className="pointer-events-none absolute size-[min(78vw,520px)] rounded-full border border-[#d6a84a]/20"
        initial={reducedMotion ? false : { scale: 0.72, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: reducedMotion ? 0 : 12 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="pointer-events-none absolute size-[min(58vw,380px)] rounded-full border border-[#e6d3ce]/15"
        initial={reducedMotion ? false : { scale: 1.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: reducedMotion ? 0 : -10 }}
        transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="relative z-10 grid place-items-center px-6 text-center">
        <motion.img
          className="size-24 object-contain sm:size-28"
          src="/logo.png"
          alt=""
          initial={reducedMotion ? false : { opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="mt-5 h-px bg-[#d6a84a]"
          initial={reducedMotion ? false : { width: 0 }}
          animate={{ width: 86 }}
          transition={{ delay: 0.2, duration: 0.38 }}
        />
        <motion.p
          className="mt-5 font-serif text-2xl font-normal tracking-[-0.025em] sm:text-3xl"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.35 }}
        >
          Shri Vishwakarma Jewellers
        </motion.p>
        <motion.p
          className="mt-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#e6d3ce]/70"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.3 }}
        >
          Quality · Trust · Tradition
        </motion.p>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#d6a84a]"
        initial={reducedMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.95, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
