import { images } from '../data.js'
import { eyebrow, sectionPad } from '../styles.js'
import VisitCta from '../components/shared/VisitCta.jsx'
import Button from '../components/ui/Button.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const announcements = [
  { tag: 'Sample offer format', title: 'Festival gifting preview', text: 'A demonstration announcement for upcoming gold coins, silver articles and thoughtful festive gifting selections.', action: 'Ask about gifting' },
  { tag: 'Sample plan format', title: 'Private collection consultation', text: 'A demonstration appointment notice for families who would like focused guidance while exploring wedding or milestone jewellery.', action: 'Plan a visit' },
  { tag: 'Sample update format', title: 'New-arrival showcase', text: 'A demonstration update for newly displayed gold, diamond, polki and gemstone designs available to explore in the showroom.', action: 'Check availability' },
]

export default function AnnouncementsPage() {
  return (
    <>
      <PageHero
        label="Showroom announcements"
        title="Updates, previews and moments worth noting."
        text="This page is prepared for future showroom news. The cards below are clearly marked demonstration content and are not active commercial offers."
        image={images.diamond}
        imageAlt="Jewellery announcement preview"
      >
        <Button href="/contact/">Confirm with showroom</Button>
      </PageHero>
      <section className={`${sectionPad} overflow-hidden bg-[#ece5e0]`}>
        <SectionHeading
          label="Preview board"
          title="A flexible home for what’s new"
          text="These sample cards demonstrate how future offers, events and collection updates will appear. Contact the showroom before relying on any announcement."
        />
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {announcements.map((item, index) => (
            <Reveal as="article" className="relative min-h-[330px] w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden border border-[#441e0b]/15 bg-[#f8f3ef] p-6 lg:w-auto lg:max-w-none" delay={index * 0.07} key={item.title}>
              <span className="absolute right-4 top-4 rounded-full border border-[#9a5a3b]/25 bg-[#e6d3ce] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-[#9a5a3b]">Demo only</span>
              <p className={`${eyebrow} mt-14`}>{item.tag}</p>
              <h2 className="font-serif text-3xl font-normal leading-tight text-[#441e0b]">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#73584a]">{item.text}</p>
              <a className="mt-6 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#441e0b]" href="/contact/">{item.action} <span>→</span></a>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-[#441e0b]/15 bg-[#e6d3ce] p-5 text-sm leading-7 text-[#62493c]">
          <strong className="text-[#441e0b]">Important:</strong> No offer shown on this demonstration page is active unless the showroom confirms it directly.
        </div>
      </section>
      <VisitCta />
    </>
  )
}
