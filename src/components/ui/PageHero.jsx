import { motion } from 'framer-motion'
import { images } from '../../data.js'
import { eyebrow } from '../../styles.js'

export default function PageHero({
  label,
  title,
  text,
  image,
  imageAlt,
  children,
}) {
  return (
    <section className="relative grid min-h-[55svh] items-center gap-8 overflow-hidden bg-[#441e0b] px-5 py-12 text-white sm:px-8 sm:py-14 lg:min-h-[540px] lg:grid-cols-[1fr_.66fr] lg:gap-[7vw] lg:px-[6vw]">
      <div className="pointer-events-none absolute -right-20 top-0 size-80 rounded-full bg-[#d6a84a]/10 blur-3xl" />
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
          className="absolute inset-0 right-[8%] overflow-hidden rounded-b-sm rounded-t-[46%] ring-1 ring-white/20"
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
          <img
            className="h-full w-full object-cover"
            src={images.heroDetail}
            alt="Fine jewellery craftsmanship detail"
          />
        </motion.div>
        <motion.div
          className="absolute left-0 top-[12%] grid size-20 place-content-center rounded-full border border-[#d6a84a]/60 bg-[#441e0b]/85 text-center backdrop-blur-md"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[8px] font-black uppercase tracking-[0.15em] text-[#e6d3ce]">
            Crafted
          </span>
          <strong className="font-serif text-xl font-normal text-[#d6a84a]">
            Since
          </strong>
          <small className="text-[8px] font-black uppercase tracking-[0.15em] text-[#e6d3ce]">
            1884
          </small>
        </motion.div>
      </motion.div>
    </section>
  )
}
