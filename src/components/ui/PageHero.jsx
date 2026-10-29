import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../../data.js'
import { eyebrow } from '../../styles.js'
import CraftBadge from './CraftBadge.jsx'

export default function PageHero({ label, title, text, image, imageAlt, children }) {
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative grid min-h-[55svh] items-center gap-8 overflow-hidden bg-[#441e0b] px-5 py-12 text-white sm:px-8 sm:py-14 lg:min-h-[540px] lg:grid-cols-[1fr_.66fr] lg:gap-[7vw] lg:px-[6vw]">
      <div className="pointer-events-none absolute -right-20 top-0 size-80 rounded-full bg-[#d6a84a]/10 blur-3xl" />
      <motion.div
        className="pointer-events-none absolute -left-32 bottom-[-13rem] size-[28rem] rounded-full border border-[#d6a84a]/15"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#d6a84a]/60" />
      </motion.div>

      <div className="relative z-10">
        <motion.p
          className={`${eyebrow} text-[#e6d3ce]`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {label}
        </motion.p>
        <motion.h1
          className="max-w-4xl font-serif text-5xl font-normal leading-[0.96] tracking-[-0.055em] sm:text-6xl lg:text-[clamp(3.8rem,5.8vw,5.8rem)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
        >
          {text}
        </motion.p>
        {children && (
          <motion.div
            className="mt-6 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22 }}
          >
            {children}
          </motion.div>
        )}
      </div>

      <motion.div
        className="relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[380px] lg:h-[440px]"
        initial={{ opacity: 0, x: 28, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-4 translate-x-3 translate-y-3 rounded-t-[46%] border border-[#d6a84a]/40" />
        <motion.div
          className="absolute inset-0 right-[8%] overflow-hidden rounded-b-sm rounded-t-[46%] shadow-[0_28px_75px_rgba(22,10,7,.32)] ring-1 ring-white/25"
          whileHover={{ scale: 1.015 }}
          transition={{ duration: 0.4 }}
        >
          <img
            className="h-full w-full object-cover transition duration-700 hover:scale-105"
            src={image}
            alt={imageAlt}
          />
        </motion.div>
        <motion.div
          className="absolute -bottom-3 right-0 h-[32%] w-[38%] overflow-hidden border-[5px] border-[#441e0b] shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <img className="h-full w-full object-cover" src={images.heroDetail} alt="Fine jewellery craftsmanship detail" />
        </motion.div>
        <CraftBadge className="absolute left-0 top-[12%]" compact />
      </motion.div>
    </section>
  )
}
