import { images, legacy } from '../data.js'
import { eyebrow, sectionPad, sectionTitle } from '../styles.js'
import Button from '../components/ui/Button.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import VisitCta from '../components/shared/VisitCta.jsx'

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Our legacy · Since c. 1884"
        title="Generations of craftsmanship. A lifetime of trust."
        text="From Ramgad in Rajasthan to Khamgaon and finally Akola, this is the story of a family enterprise shaped by courage, integrity and an enduring respect for jewellery craft."
        image={images.showroom}
        imageAlt="Shri Vishwakarma Jewellers showroom"
      >
        <Button href="#legacy">Explore the journey</Button>
      </PageHero>

      <section className={`${sectionPad} grid gap-8 bg-[#e6d3ce] lg:grid-cols-[.9fr_1fr] lg:gap-[9vw]`}>
        <Reveal>
          <p className={eyebrow}>Seven chapters · One promise</p>
          <h2 className={sectionTitle}>Every generation added something of its own.</h2>
        </Reveal>
        <Reveal>
          <p className="text-base leading-8 text-[#73584a]">
            Craftsmanship. Perseverance. Expansion. New perspective. Together,
            these chapters have shaped the business we are proud to carry forward today.
          </p>
          <blockquote className="mt-6 font-serif text-2xl italic leading-snug text-[#441e0b] sm:text-3xl">
            “A family’s greatest inheritance is not simply the business it leaves
            behind, but the values it passes on.”
          </blockquote>
        </Reveal>
      </section>

      <section className={`${sectionPad} relative bg-[#ece5e0]`} id="legacy">
        {legacy.map((chapter, index) => (
          <Reveal
            as="article"
            className="relative mx-auto mb-10 grid max-w-5xl grid-cols-[48px_1fr] gap-4 last:mb-0 sm:grid-cols-[58px_1fr_76px] sm:gap-6"
            key={chapter.name}
          >
            <div className="z-10 grid size-12 place-items-center rounded-full border border-[#441e0b] bg-[#ece5e0] font-serif text-xs text-[#441e0b] sm:size-14">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="border-b border-[#441e0b]/15 pb-10">
              <p className={eyebrow}>{chapter.era}</p>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.04em] text-[#441e0b] sm:text-5xl">{chapter.name}</h2>
              <h3 className="mt-1 font-serif text-lg font-normal italic text-[#9a5a3b]">{chapter.title}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#73584a] sm:text-base">{chapter.text}</p>
            </div>
            <div className="hidden size-[72px] place-items-center rounded-full bg-[#441e0b] font-serif text-2xl text-[#ece5e0] sm:grid">
              {chapter.name
                .split(/\s|&|,/)
                .filter(Boolean)
                .slice(0, 2)
                .map((name) => name[0])
                .join('')}
            </div>
          </Reveal>
        ))}
      </section>

      <section className={`${sectionPad} bg-[#441e0b] text-center text-white`}>
        <p className={`${eyebrow} text-[#e6d3ce]`}>Our legacy, our promise</p>
        <h2 className="mx-auto max-w-4xl font-serif text-4xl font-normal leading-[1.04] tracking-[-0.045em] sm:text-5xl">
          Honour the past. Strengthen the present. Build a legacy worthy of the future.
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base">
          From a craftsman’s beginnings in Rajasthan to a growing jewellery business
          in Akola, our story reflects generations of perseverance, enterprise and trust.
        </p>
        <strong className="mt-5 block font-serif text-xl font-normal italic text-[#e6d3ce]">
          Generations have built our legacy. Your trust gives it meaning.
        </strong>
      </section>
      <VisitCta />
    </>
  )
}
