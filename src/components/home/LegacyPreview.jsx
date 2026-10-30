import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../../data.js'
import { eyebrow } from '../../styles.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

const imageStrips = Array.from({ length: 7 }, (_, index) => index)

export default function LegacyPreview() {
  const [activeImage, setActiveImage] = useState(0)
  const [settledImage, setSettledImage] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    images.legacyShowcase.forEach((source) => {
      const preloader = new window.Image()
      preloader.src = source
    })
  }, [])

  useEffect(() => {
    if (reducedMotion || paused) return undefined

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.legacyShowcase.length)
    }, 3400)

    return () => window.clearInterval(interval)
  }, [paused, reducedMotion])

  useEffect(() => {
    if (reducedMotion || activeImage === settledImage) return undefined

    const settleTimer = window.setTimeout(() => {
      setSettledImage(activeImage)
    }, 860)

    return () => window.clearTimeout(settleTimer)
  }, [activeImage, reducedMotion, settledImage])

  return (
    <section className="grid bg-[#441e0b] text-white lg:grid-cols-2">
      <Reveal
        className="group relative min-h-[360px] overflow-hidden bg-[#2c1308] sm:min-h-[470px] lg:min-h-[590px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={images.legacyShowcase[reducedMotion ? activeImage : settledImage]}
          alt="Shri Vishwakarma Jewellers showroom and craftsmanship in Akola"
          loading="lazy"
          decoding="async"
        />

        {!reducedMotion && activeImage !== settledImage && imageStrips.map((strip) => (
          <motion.div
            className="absolute inset-y-0 z-10 overflow-hidden border-r border-white/10"
            style={{
              left: `${(strip / imageStrips.length) * 100}%`,
              width: `${100 / imageStrips.length + 0.08}%`,
            }}
            initial={{
              clipPath: strip % 2 === 0
                ? 'inset(0 0 100% 0)'
                : 'inset(100% 0 0 0)',
              y: strip % 2 === 0 ? '-5%' : '5%',
            }}
            animate={{ clipPath: 'inset(0 0 0 0)', y: '0%' }}
            transition={{
              duration: 0.58,
              delay: strip * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden="true"
            key={`${activeImage}-${strip}`}
          >
            <img
              className="absolute inset-y-0 h-full max-w-none object-cover"
              style={{
                left: `${strip * -100}%`,
                width: `${imageStrips.length * 100}%`,
              }}
              src={images.legacyShowcase[activeImage]}
              alt=""
            />
          </motion.div>
        ))}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160a07]/55 via-transparent to-black/10" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-6">
          <span className="bg-[#ece5e0]/95 px-3 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-[#441e0b] shadow-lg backdrop-blur-md">
            Akola · Maharashtra
          </span>
          <div
            className="flex items-center gap-2 rounded-full border border-white/20 bg-[#2c1308]/55 px-3 py-2 backdrop-blur-xl"
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {images.legacyShowcase.map((image, index) => (
              <button
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeImage ? 'w-6 bg-[#efc96f]' : 'w-1.5 bg-white/55 hover:bg-white'
                }`}
                type="button"
                aria-label={`Show legacy image ${index + 1}`}
                aria-current={index === activeImage ? 'true' : undefined}
                onClick={() => setActiveImage(index)}
                key={image}
              />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="flex flex-col items-start justify-center px-5 py-14 sm:px-10 lg:px-[7vw] lg:py-16">
        <p className={`${eyebrow} text-[#e6d3ce]`}>Our legacy</p>
        <h2 className="font-serif text-4xl font-normal leading-[1.04] tracking-[-0.045em] sm:text-5xl">
          From a craftsman’s hands in Rajasthan to a name trusted in Akola.
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
          A story that began around 1884 has travelled through generations,
          cities and changing times—held together by integrity, perseverance
          and an enduring respect for craft.
        </p>
        <blockquote className="my-6 border-l border-[#e6d3ce] pl-5 font-serif text-xl italic leading-relaxed text-[#e6d3ce]">
          “Generations have built our legacy. Your trust gives it meaning.”
        </blockquote>
        <Button href="/about/" variant="light">Read our story</Button>
      </Reveal>
    </section>
  )
}
