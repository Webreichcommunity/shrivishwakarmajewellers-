import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../../data.js'
import { eyebrow } from '../../styles.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function LegacyPreview() {
  const [activeImage, setActiveImage] = useState(0)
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
    }, 4600)

    return () => window.clearInterval(interval)
  }, [paused, reducedMotion])

  return (
    <section className="grid bg-[#441e0b] text-white lg:grid-cols-2">
      <Reveal
        className="group relative min-h-[360px] overflow-hidden bg-[#2c1308] sm:min-h-[470px] lg:min-h-[590px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {images.legacyShowcase.map((image, index) => (
          <motion.img
            className="absolute inset-0 h-full w-full object-cover"
            src={image}
            alt={index === 0 ? 'Shri Vishwakarma Jewellers showroom in Akola' : ''}
            aria-hidden={index !== 0}
            loading="lazy"
            decoding="async"
            animate={{
              opacity: index === activeImage ? 1 : 0,
              scale: index === activeImage && !reducedMotion ? 1.035 : 1,
            }}
            transition={{
              opacity: { duration: reducedMotion ? 0 : 1.15, ease: 'easeInOut' },
              scale: { duration: 5.8, ease: 'linear' },
            }}
            key={image}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160a07]/55 via-transparent to-black/10" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-6">
          <span className="bg-[#ece5e0]/95 px-3 py-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#441e0b] shadow-lg backdrop-blur-md">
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
