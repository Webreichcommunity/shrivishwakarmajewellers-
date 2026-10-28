import { images } from '../../data.js'
import { eyebrow } from '../../styles.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function LegacyPreview() {
  return (
    <section className="grid bg-[#441e0b] text-white lg:grid-cols-2">
      <Reveal className="relative min-h-[360px] overflow-hidden sm:min-h-[470px] lg:min-h-[590px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={images.showroom}
          alt="Shri Vishwakarma Jewellers showroom in Akola"
          loading="lazy"
        />
        <span className="absolute bottom-4 left-4 bg-[#ece5e0] px-3 py-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#441e0b]">
          Akola · Maharashtra
        </span>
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
