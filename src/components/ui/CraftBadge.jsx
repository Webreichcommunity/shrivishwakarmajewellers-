import { motion, useReducedMotion } from 'framer-motion'

export default function CraftBadge({ className = '', compact = false }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={`relative grid shrink-0 place-items-center rounded-full border border-white/35 bg-[#2c1308]/55 text-center text-white shadow-[0_18px_55px_rgba(0,0,0,.38),inset_0_1px_0_rgba(255,255,255,.24)] backdrop-blur-xl ${
        compact ? 'size-24 sm:size-[6.5rem]' : 'size-28'
      } ${className}`}
      animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      aria-label="More than 140 years of family craft"
    >
      <motion.span
        className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#efc96f]/45"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />
      <span className="pointer-events-none absolute inset-1.5 rounded-full border border-white/10" />
      <span className="pointer-events-none absolute inset-x-4 top-2 h-5 rounded-[50%] bg-white/15 blur-md" />
      <span className="pointer-events-none absolute bottom-2 right-3 size-2 rounded-full bg-[#efc96f]/50 blur-[2px]" />

      <div className="relative z-10 grid place-items-center">
        <span className="mb-1.5 block size-1.5 rotate-45 border border-[#efc96f] bg-[#d6a84a]/25" />
        <strong className={`block font-serif font-medium leading-none text-[#f4d58a] ${compact ? 'text-[1.6rem]' : 'text-3xl'}`}>
          140+
        </strong>
        <span className="mt-1 block text-[7px] font-semibold uppercase leading-3 tracking-[0.13em] text-white/85">
          Years of
          <br />
          family craft
        </span>
      </div>
    </motion.div>
  )
}
