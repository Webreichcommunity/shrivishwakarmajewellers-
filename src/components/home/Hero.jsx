import { motion, useReducedMotion } from 'framer-motion'
import { announcements } from '../../announcements.js'
import { business, images } from '../../data.js'
import { eyebrow, heroTitle } from '../../styles.js'
import Button from '../ui/Button.jsx'
import CraftBadge from '../ui/CraftBadge.jsx'
import TypewriterWord from '../ui/TypewriterWord.jsx'

const heroAnnouncements = announcements.slice(0, 2)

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
          className={heroTitle}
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
          className="mt-6 grid grid-cols-1 gap-2 border-t border-white/15 pt-4 min-[430px]:grid-cols-2 sm:gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          {heroAnnouncements.map((item, index) => (
            <a
              className={`group relative min-w-0 overflow-hidden rounded-xl border px-4 py-3.5 text-left text-white no-underline backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#efc96f]/80 hover:bg-white/10 ${
                index === 0
                  ? 'border-[#d6a84a]/60 bg-gradient-to-r from-[#d6a84a]/20 to-white/[0.04] shadow-[inset_0_0_28px_rgba(214,168,74,.08)]'
                  : 'border-white/10 bg-white/[0.045]'
              }`}
              href="/announcements/"
              key={item.title}
            >
              {index === 0 && <span className="absolute inset-y-0 left-0 w-0.5 bg-[#efc96f]" />}
              <span className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f4cf82]">
                Announcement {String(index + 1).padStart(2, '0')}
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-white/20 text-sm text-white transition group-hover:border-[#efc96f] group-hover:bg-[#efc96f] group-hover:text-[#441e0b]">→</span>
              </span>
              <strong className="mt-2 block font-serif text-lg font-normal leading-tight text-white sm:text-xl">
                {item.title}
              </strong>
              <span className="mt-1.5 block text-[11px] leading-4 text-white/65">
                {item.action}
              </span>
            </a>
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
