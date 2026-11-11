import { collectionFamilies } from '../../data.js'
import { sectionPad } from '../../styles.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function CollectionPreview() {
  return (
    <section className={`${sectionPad} overflow-hidden bg-[#ece5e0]`}>
      <SectionHeading
        label="Curated for every chapter"
        title="Explore our jewellery world"
        text="Swipe through five collection families, each with its own character—from everyday elegance to once-in-a-lifetime celebrations."
      />
      <div className="-mx-5 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 xl:grid-cols-5">
        {collectionFamilies.map((family, index) => (
          <Reveal
            as="article"
            className={`group relative w-[78vw] max-w-[310px] shrink-0 snap-center self-start overflow-hidden bg-[#441e0b] shadow-xl shadow-[#441e0b]/10 sm:w-[43vw] lg:w-auto lg:max-w-none ${
              index % 2 === 0
                ? 'min-h-[350px] lg:mt-10 lg:min-h-[390px]'
                : 'min-h-[400px] lg:min-h-[470px]'
            }`}
            delay={index * 0.05}
            key={family.name}
          >
            <img
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]"
              src={family.image}
              alt={`${family.name} jewellery collection`}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2c1308]/95 via-[#2c1308]/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <span className="text-[10px] font-medium text-[#e6d3ce]">0{index + 1}</span>
              <h3 className="mt-2 font-serif text-3xl font-normal">{family.name}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.09em] text-white/65">
                {family.galleryOnly
                  ? `${family.items.length} featured pieces`
                  : `${family.items.length} curated ${family.items.length === 1 ? 'category' : 'categories'}`}
              </p>
              <a
                className="mt-4 flex justify-between border-t border-white/35 pt-3 text-[11px] font-medium uppercase tracking-[0.11em] no-underline"
                href={`/collections/#${family.id}`}
              >
                Discover <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-[#9a5a3b] lg:hidden">
        Swipe to explore →
      </p>
    </section>
  )
}
