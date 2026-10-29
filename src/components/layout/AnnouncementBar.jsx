import { motion, useReducedMotion } from 'framer-motion'

const announcement =
  '140+ years of family craft  ·  Quality  ·  Trust  ·  Tradition  ·  Jewellery for generations'

export default function AnnouncementBar() {
  const reducedMotion = useReducedMotion()

  return (
    <div
      className="relative h-8 overflow-hidden border-b border-[#f4d99a]/20 bg-[#2c1308] text-[#fff8ef]"
      aria-label="Showroom notices"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#2c1308] to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#2c1308] to-transparent sm:w-20" />
      <motion.div
        className="flex h-full w-max items-center whitespace-nowrap"
        animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((group) => (
          <div className="flex shrink-0 items-center" key={group} aria-hidden={group === 1}>
            {[0, 1, 2].map((item) => (
              <span
                className="flex items-center gap-6 pr-6 text-[9px] font-medium uppercase tracking-[0.19em] text-white/75 sm:gap-8 sm:pr-8 sm:text-[10px]"
                key={item}
              >
                {announcement}
                <span className="size-1 rotate-45 bg-[#d6a84a]" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
