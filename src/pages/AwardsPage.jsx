import PageHero from '../components/PageHero'
import AwardsSection from '../components/sections/AwardsSection'
import CtaBand from '../components/sections/CtaBand'
import { usePageTitle } from '../hooks/usePageTitle'
import { awards } from '../data'

export default function AwardsPage() {
  usePageTitle('Mükafatlar')

  return (
    <>
      <PageHero
        eyebrow={awards.eyebrow}
        title={awards.title}
        intro={awards.intro}
        breadcrumbs={[{ label: 'Mükafatlar' }]}
      />
      <AwardsSection showCta={false} showHeading={false} />
      <CtaBand
        title="Nailiyyətlərimizi izləyin"
        text="Yeni medallar və yarış nəticələri barədə məlumat üçün xəbərlər bölməsinə baxın."
        primary={{ label: 'Xəbərlər', href: '/xeberler' }}
        secondary={{ label: 'Yarış təqvimi', href: '/teqvim' }}
      />
    </>
  )
}
