import { sectionPad } from '../../styles.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const trustCards = [
  ['BIS', 'Hallmark awareness', 'Ask our team about purity marks and how to verify a HUID through the BIS Care app.'],
  ['IGI', 'Certified diamond guidance', 'Review the applicable grading report and understand its details before choosing.'],
  ['Pt', 'Certified platinum', 'Explore platinum options with clear product and certification guidance.'],
  ['GST', 'Verified business details', 'Legal name, GST identity, address and public support details are clearly available.'],
]

export default function CertificationSection() {
  return (
    <section className={`${sectionPad} overflow-hidden bg-[#e6d3ce]`}>
      <SectionHeading
        label="Confidence in every detail"
        title="Trust should be visible, not merely promised"
        text="Review the product, ask questions, understand the applicable certificate and keep a detailed invoice."
        center
      />
      <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
        {trustCards.map(([mark, title, text], index) => (
          <Reveal
            as="article"
            className="group w-[76vw] max-w-[300px] shrink-0 snap-center border border-[#441e0b]/15 bg-[#f8f3ef]/65 p-6 transition duration-300 hover:-translate-y-1 hover:bg-[#f8f3ef] lg:w-auto lg:max-w-none"
            delay={index * 0.05}
            key={title}
          >
            <div className="mb-8 grid size-14 place-items-center rounded-full border border-[#441e0b] font-serif text-lg text-[#441e0b]">{mark}</div>
            <h3 className="font-serif text-2xl font-normal text-[#441e0b]">{title}</h3>
            <p className="mt-2 text-xs leading-6 text-[#795f52]">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
