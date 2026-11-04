import { sectionPad } from '../../styles.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const trustCards = [
  {
    mark: 'BIS',
    title: 'Hallmark awareness',
    text: 'Ask our team about purity marks and how to verify a HUID through the BIS Care app.',
    image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%204.05.10%20PM.jpeg',
  },
  {
    mark: 'IGI',
    title: 'Certified diamond guidance',
    text: 'Review the applicable grading report and understand its details before choosing.',
    image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%204.05.10%20PM%20(1).jpeg',
  },
  {
    mark: 'Pt',
    title: 'Certified platinum',
    text: 'Explore platinum options with clear product and certification guidance.',
    image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%204.05.11%20PM.jpeg',
  },
  {
    mark: 'Bill',
    title: 'Transparent billing',
    text: 'A clear, itemised invoice keeps every purchase detail easy to understand and retain.',
    image: 'https://images.pexels.com/photos/6862443/pexels-photo-6862443.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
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
        {trustCards.map((card, index) => (
          <Reveal
            as="article"
            className="group w-[78vw] max-w-[310px] shrink-0 snap-center overflow-hidden border border-[#441e0b]/15 bg-[#f8f3ef]/70 shadow-[0_14px_35px_rgba(68,30,11,.08)] transition duration-300 hover:-translate-y-1 hover:bg-[#f8f3ef] lg:w-auto lg:max-w-none"
            delay={index * 0.05}
            key={card.title}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#d9cbc3]">
              <img
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                src={card.image}
                alt={`${card.title} at Shri Vishwakarma Jewellers`}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c1308]/25 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 grid min-h-12 min-w-12 place-items-center rounded-full border border-white/45 bg-[#2c1308]/70 px-2 font-serif text-sm text-white shadow-lg backdrop-blur-md">
                {card.mark}
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-serif text-2xl font-normal leading-tight text-[#441e0b]">{card.title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#795f52]">{card.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
