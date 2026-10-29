import { motion, useReducedMotion } from 'framer-motion'
import { business, images } from '../../data.js'
import { eyebrow } from '../../styles.js'
import Button from '../ui/Button.jsx'
import CraftBadge from '../ui/CraftBadge.jsx'
import TypewriterWord from '../ui/TypewriterWord.jsx'

const highlights = [
  ['140+', 'Years of family craft', true],
  ['7 days', 'Open every week', false],
]

export default function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative grid overflow-hidden bg-[#441e0b] px-5 py-10 text-center text-[#fffaf7] sm:px-8 sm:py-12 lg:min-h-[calc(88svh-4rem)] lg:grid-cols-[1.12fr_.72fr] lg:items-center lg:gap-[4.5vw] lg:px-[6vw] lg:py-8 lg:text-left">
      <div className="pointer-events-none absolute -left-[12vw] -top-[28vw] size-[62vw] rounded-full bg-[radial-gradient(circle,rgba(230,211,206,.15),transparent_66%)]" />
      <motion.div
        className="pointer-events-none absolute -right-28 top-6 size-72 rounded-full border border-[#d6a84a]/15 sm:size-96"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#d6a84a]/55" />
      </motion.div>

      <div className="relative z-10 mx-auto min-w-0 max-w-3xl lg:mx-0">
        <motion.p
          className={`${eyebrow} text-[#e6d3ce]`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Generations of craftsmanship · Rooted in Akola
        </motion.p>
        <motion.h1
          className="font-serif text-[clamp(1.95rem,8.8vw,2.45rem)] font-normal leading-[0.98] tracking-[-0.05em] sm:text-6xl lg:text-[clamp(3.35rem,4.7vw,5rem)] lg:leading-[0.94]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.72 }}
        >
          Jewellery that becomes
          <br />
          part of your <span className="inline-block"><TypewriterWord /></span>
        </motion.h1>
        <motion.p
          className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7 lg:mx-0"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          Gold, diamond, silver and heirloom-inspired pieces, brought together
          with thoughtful guidance and a family promise of trust.
        </motion.p>
        <motion.div
          className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button href="/collections/">Explore collections</Button>
          <Button href={business.maps} variant="light">Visit our showroom</Button>
        </motion.div>

        <motion.div
          className="mt-6 grid grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] gap-2 border-t border-white/15 pt-4 sm:gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          {highlights.map(([number, label, featured]) => (
            <div
              className={`relative min-w-0 overflow-hidden rounded-xl border px-2 py-3 text-center backdrop-blur-sm sm:px-3 lg:text-left ${
                featured
                  ? 'border-[#d6a84a]/60 bg-gradient-to-r from-[#d6a84a]/20 to-white/[0.04] shadow-[inset_0_0_28px_rgba(214,168,74,.08)]'
                  : 'border-white/10 bg-white/[0.045]'
              }`}
              key={number}
            >
              {featured && <span className="absolute inset-y-0 left-0 w-0.5 bg-[#efc96f]" />}
              <strong className={`block font-serif font-normal leading-none ${featured ? 'text-2xl text-[#efc96f] sm:text-3xl' : 'text-xl text-white sm:text-2xl'}`}>
                {number}
              </strong>
              <span className="mt-1.5 block text-[9px] font-medium uppercase leading-4 tracking-[0.07em] text-white/70 sm:text-[10px]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="relative mt-8 h-[250px] sm:h-[310px] lg:mt-0 lg:h-[min(58vh,570px)] lg:min-h-[430px]"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85 }}
      >
        <div className="absolute inset-0 right-[6%] overflow-hidden rounded-t-[44%] shadow-[0_28px_70px_rgba(22,10,7,.3)] ring-1 ring-white/20">
          <img
            className="h-full w-full object-cover"
            src={images.hero}
            alt="Featured jewellery at Shri Vishwakarma Jewellers"
            fetchPriority="high"
          />
        </div>
        <div className="absolute -bottom-3 right-0 h-[34%] w-[37%] overflow-hidden border-[6px] border-[#441e0b]">
          <img className="h-full w-full object-cover" src={images.homeHeroInset} alt="Shri Vishwakarma Jewellers showroom detail" />
        </div>
        <CraftBadge className="absolute left-0 top-[8%]" compact />
      </motion.div>
    </section>
  )
}
