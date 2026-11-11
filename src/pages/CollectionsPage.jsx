import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { business, collectionFamilies, images } from '../data.js'
import { eyebrow, sectionPad } from '../styles.js'
import Button from '../components/ui/Button.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import VisitCta from '../components/shared/VisitCta.jsx'

export default function CollectionsPage() {
  const [activeFamily, setActiveFamily] = useState(collectionFamilies[0].id)

  useEffect(() => {
    const sections = collectionFamilies
      .map((family) => document.getElementById(family.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) setActiveFamily(visible[0].target.id)
      },
      { rootMargin: '-28% 0px -62% 0px', threshold: [0, 0.01] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHero
        label="The collections"
        title="Crafted for celebrations, rituals and every day in between."
        text="Explore our principal jewellery families and the categories available for an in-person showroom consultation. Availability, price and specifications may vary."
        image={images.gold}
        imageAlt="Gold jewellery collection"
      >
        <Button href={`https://wa.me/${business.goldRawPhone}`}>Gold &amp; Platinum enquiries</Button>
        <Button href={`https://wa.me/${business.silverRawPhone}`} variant="light">Silver enquiries</Button>
      </PageHero>

      <div className="sticky top-[6.75rem] z-40 overflow-x-auto border-y border-[#d6a84a]/20 bg-[#ece5e0]/75 px-3 py-2 shadow-[0_12px_35px_rgba(68,30,11,.12)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:top-[7.25rem] sm:px-6">
        <nav
          className="relative mx-auto flex w-max min-w-full items-center gap-1 rounded-full border border-[#d6a84a]/40 bg-[#2c1308]/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_8px_30px_rgba(44,19,8,.18)] sm:min-w-0"
          aria-label="Collection categories"
        >
          {collectionFamilies.map((family) => {
            const isActive = activeFamily === family.id

            return (
              <a
                className={`relative shrink-0 overflow-hidden rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] no-underline transition-colors sm:px-5 ${
                  isActive ? 'text-[#2c1308]' : 'text-white/75 hover:text-white'
                }`}
                href={`#${family.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => setActiveFamily(family.id)}
                key={family.id}
              >
                {isActive && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d6a84a] via-[#f0d18f] to-[#d6a84a] shadow-[0_0_24px_rgba(214,168,74,.24)]"
                    layoutId="active-collection-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{family.name}</span>
              </a>
            )
          })}
        </nav>
      </div>

      {collectionFamilies.map((family, familyIndex) => (
        <section
          className={`${sectionPad} scroll-mt-[11rem] sm:scroll-mt-[12rem] ${familyIndex % 2 ? 'bg-[#e6d3ce]' : 'bg-[#ece5e0]'}`}
          id={family.id}
          key={family.id}
        >
          <div className="mb-9 grid items-end gap-3 lg:grid-cols-[1fr_.8fr]">
            <div>
              <p className={eyebrow}>Collection 0{familyIndex + 1}</p>
              <h2 className="font-serif text-5xl font-normal tracking-[-0.05em] text-[#441e0b] sm:text-6xl">{family.name}</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#73584a] sm:text-base">{family.intro}</p>
          </div>
          {family.galleryOnly ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
              {family.items.map((item, index) => (
                <Reveal
                  as="article"
                  className={`group relative aspect-[4/5] min-h-[360px] overflow-hidden bg-[#441e0b] shadow-xl shadow-[#441e0b]/10 ${
                    index === family.items.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                  delay={index * 0.04}
                  key={item.name}
                >
                  <img
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]"
                    src={item.image}
                    alt={`${item.name} at Shri Vishwakarma Jewellers`}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241005]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 z-10 text-white">
                    <h3 className="sr-only">{item.name}</h3>
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#f0d18f]">
                      Platinum jewellery · {String(index + 1).padStart(2, '0')}
                    </span>
                    <a
                      className="mt-3 flex justify-between border-t border-white/35 pt-3 text-[11px] font-medium uppercase tracking-[0.1em] no-underline transition hover:border-[#f0d18f] hover:text-[#f0d18f]"
                      href={`https://wa.me/${business.goldRawPhone}?text=${encodeURIComponent(`Hello, I would like to know more about this platinum jewellery piece.`)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Enquire about this piece <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
          <div className="grid gap-3 lg:grid-cols-[.72fr_1.28fr] lg:gap-4">
            <Reveal
              as="div"
              className="group relative aspect-[4/3] overflow-hidden rounded-t-[4rem] bg-[#441e0b] shadow-xl shadow-[#441e0b]/10 sm:aspect-[16/9] lg:aspect-auto lg:min-h-[620px] lg:rounded-t-[9rem]"
            >
              <img
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                src={family.image}
                alt={`${family.name} collection at Shri Vishwakarma Jewellers`}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241005]/90 via-[#241005]/5 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white sm:inset-x-8 sm:bottom-8">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#f0d18f]">
                  Signature selection
                </span>
                <p className="mt-2 max-w-sm font-serif text-2xl leading-tight sm:text-3xl">
                  Designed to be seen in person, chosen with confidence, and remembered.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2 lg:gap-4">
              {family.items.map((item, index) => {
                const isOddLast = family.items.length % 2 === 1 && index === family.items.length - 1

                return (
                  <Reveal
                    as="article"
                    className={`group relative aspect-[.9] min-h-[300px] overflow-hidden bg-[#441e0b] shadow-lg shadow-[#441e0b]/10 ${
                      isOddLast ? 'sm:col-span-2 sm:aspect-[1.85] lg:min-h-[300px]' : ''
                    }`}
                    delay={index * 0.04}
                    key={item.name}
                  >
                    <img
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]"
                      src={item.image}
                      alt={`${item.name} at Shri Vishwakarma Jewellers`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241005]/95 via-[#241005]/5 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5 z-10 text-white">
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#f0d18f]">
                        {family.name} · {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="my-2 font-serif text-2xl font-normal sm:text-3xl">{item.name}</h3>
                      <a
                        className="flex justify-between border-t border-white/35 pt-3 text-[11px] font-medium uppercase tracking-[0.1em] no-underline transition hover:border-[#f0d18f] hover:text-[#f0d18f]"
                        href={`https://wa.me/${family.id === 'silver' ? business.silverRawPhone : business.goldRawPhone}?text=${encodeURIComponent(`Hello, I would like to know more about ${item.name}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Enquire <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
          )}
        </section>
      ))}
      <VisitCta />
    </>
  )
}
