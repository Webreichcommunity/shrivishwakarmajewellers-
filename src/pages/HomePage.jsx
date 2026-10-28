import CertificationSection from '../components/home/CertificationSection.jsx'
import CollectionPreview from '../components/home/CollectionPreview.jsx'
import Hero from '../components/home/Hero.jsx'
import InstagramSection from '../components/home/InstagramSection.jsx'
import LegacyPreview from '../components/home/LegacyPreview.jsx'
import JournalPreview from '../components/shared/JournalPreview.jsx'
import VisitCta from '../components/shared/VisitCta.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionPreview />
      <InstagramSection />
      <LegacyPreview />
      <CertificationSection />
      <JournalPreview />
      <VisitCta />
    </>
  )
}
