import { business } from '../../data.js'
import { eyebrow } from '../../styles.js'
import Button from '../ui/Button.jsx'

export default function VisitCta() {
  return (
    <section className="grid items-center gap-8 bg-[#441e0b] px-5 py-14 text-white sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-[8vw] lg:px-[6vw] lg:py-16">
      <div>
        <p className={`${eyebrow} text-[#e6d3ce]`}>Visit us in Akola</p>
        <h2 className="font-serif text-4xl font-normal leading-[1.04] tracking-[-0.045em] sm:text-5xl">
          See the detail. Feel the craft. Find the piece that feels like yours.
        </h2>
      </div>
      <div>
        <p className="text-sm leading-6 text-white/70">{business.address}</p>
        <p className="text-sm text-white/70">{business.hours}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button href={business.maps} variant="light">Get directions</Button>
          <Button href={`https://wa.me/${business.goldRawPhone}`} variant="outline">WhatsApp Gold</Button>
          <Button href={`https://wa.me/${business.silverRawPhone}`} variant="outline">WhatsApp Silver</Button>
        </div>
      </div>
    </section>
  )
}
