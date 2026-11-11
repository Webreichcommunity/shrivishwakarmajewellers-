import { images, legacy } from '../data.js'
import { eyebrow, sectionPad, sectionTitle } from '../styles.js'
import Button from '../components/ui/Button.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import VisitCta from '../components/shared/VisitCta.jsx'

function getInitials(name) {
  return name
    .split(/\s|&|,/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}

function LegacyPortraits({ chapter }) {
  const portraits = chapter.portraits ?? [{ name: chapter.name }]

  return (
    <div
      className="flex shrink-0 -space-x-3 self-start sm:-space-x-4"
      aria-label={`Portraits of ${portraits.map((portrait) => portrait.name).join(', ')}`}
    >
      {portraits.map((portrait) => (
        <div
          className="relative grid size-20 place-items-center overflow-hidden rounded-full border-[3px] border-[#ece5e0] bg-[#441e0b] font-serif text-xl text-[#ece5e0] shadow-[0_12px_30px_rgba(68,30,11,0.18)] ring-1 ring-[#9a5a3b]/45 sm:size-24 lg:size-28"
          title={portrait.name}
          key={portrait.name}
        >
          <span aria-hidden="true">{getInitials(portrait.name)}</span>
          {portrait.image && (
            <img
              className="absolute inset-0 size-full object-cover object-center"
              src={portrait.image}
              alt={`${portrait.name} portrait`}
              loading="lazy"
              decoding="async"
              onError={(event) => { event.currentTarget.hidden = true }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Our legacy · Since 1884"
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
            className="relative mx-auto mb-12 grid max-w-6xl grid-cols-[48px_minmax(0,1fr)] gap-4 last:mb-0 sm:grid-cols-[58px_minmax(0,1fr)] sm:gap-6"
            key={chapter.name}
          >
            <div className="z-10 grid size-12 place-items-center rounded-full border border-[#441e0b] bg-[#ece5e0] font-serif text-xs text-[#441e0b] sm:size-14">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="border-b border-[#441e0b]/15 pb-12">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="min-w-0 pt-1">
                  <p className={eyebrow}>{chapter.era}</p>
                  <h2 className="font-serif text-3xl font-normal tracking-[-0.04em] text-[#441e0b] sm:text-4xl lg:text-5xl">{chapter.name}</h2>
                  <h3 className="mt-1 font-serif text-lg font-normal italic text-[#9a5a3b]">{chapter.title}</h3>
                </div>
                <LegacyPortraits chapter={chapter} />
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#73584a] sm:text-base">{chapter.text}</p>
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
