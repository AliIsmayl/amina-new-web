import PageHero from '../components/PageHero'
import About from '../components/sections/About'
import Duties from '../components/sections/Duties'
import Partners from '../components/sections/Partners'
import CtaBand from '../components/sections/CtaBand'
import { usePageTitle } from '../hooks/usePageTitle'
import { about } from '../data'

export default function AboutPage() {
  usePageTitle('Haqqımızda')

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        intro={about.paragraphs[0]}
        breadcrumbs={[{ label: 'Haqqımızda' }]}
      />
      <About />
      <Duties />
      <Partners />
      <CtaBand
        title="Suallarınız var?"
        text="Assosiasiyanın fəaliyyəti, üzvlük və regional bölmələr barədə məlumat üçün yazın."
        secondary={{ label: 'Tariximiz', href: '/tariximiz' }}
      />
    </>
  )
}
