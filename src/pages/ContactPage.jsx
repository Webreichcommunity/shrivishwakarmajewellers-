import { business, images } from '../data.js'
import { eyebrow, sectionPad, sectionTitle } from '../styles.js'
import ContactForm from '../components/contact/ContactForm.jsx'
import ShowroomMap from '../components/shared/ShowroomMap.jsx'
import Button from '../components/ui/Button.jsx'
import PageHero from '../components/ui/PageHero.jsx'

const contactDetails = [
  ['01', 'Showroom', business.address, business.maps, 'Open Google Maps ↗'],
  ['02', 'Shri Vishwakarma Jewellers Gold', business.goldPhone, `https://wa.me/${business.goldRawPhone}`, 'WhatsApp the Gold team ↗'],
  ['03', 'Shri Vishwakarma Jewellers Silver', business.silverPhone, `https://wa.me/${business.silverRawPhone}`, 'WhatsApp the Silver team ↗'],
  ['04', 'Email & hours', `${business.email} · ${business.hours}`, `mailto:${business.email}`, 'Send an email ↗'],
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact the showroom"
        title="Let’s help you find the right piece."
        text="Visit us on Mahatma Gandhi Road, call for a quick conversation, or send an enquiry. Our team will guide you on availability, certification and showroom services."
        image={images.showroom}
        imageAlt="Shri Vishwakarma Jewellers Akola showroom"
      >
        <Button href={business.maps}>Get directions</Button>
        <Button href={`tel:+${business.goldRawPhone}`} variant="light">Call Gold</Button>
        <Button href={`tel:+${business.silverRawPhone}`} variant="light">Call Silver</Button>
      </PageHero>

      <section className={`${sectionPad} grid gap-10 bg-[#ece5e0] lg:grid-cols-[.8fr_1.2fr] lg:gap-[7vw]`}>
        <div>
          <p className={eyebrow}>Visit · Call · Write</p>
          <h2 className={sectionTitle}>We’d be glad to hear from you.</h2>
          {contactDetails.map(([number, title, text, href, action]) => (
            <div className="mt-6 grid grid-cols-[36px_1fr] gap-3 border-t border-[#441e0b]/15 pt-5" key={title}>
              <span className="font-serif text-sm text-[#a87358]">{number}</span>
              <div>
                <small className="text-[11px] font-black uppercase tracking-[0.13em] text-[#9a5a3b]">{title}</small>
                <p className="my-2 text-sm leading-6 text-[#5f4639]">{text}</p>
                <a className="text-[11px] font-black text-[#441e0b]" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{action}</a>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-[#f8f3ef] p-5 sm:p-8">
          <p className={eyebrow}>Send an enquiry</p>
          <h2 className="font-serif text-4xl font-normal tracking-[-0.04em] text-[#441e0b] sm:text-5xl">Tell us what you have in mind.</h2>
          <ContactForm />
        </div>
      </section>
      <ShowroomMap />
    </>
  )
}
