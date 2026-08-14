import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import SportsGrid from '../components/sections/SportsGrid'
import Duties from '../components/sections/Duties'
import EventsSection from '../components/sections/EventsSection'
import AwardsSection from '../components/sections/AwardsSection'
import NewsSection from '../components/sections/NewsSection'
import Partners from '../components/sections/Partners'
import CtaBand from '../components/sections/CtaBand'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle()

  return (
    <>
      <Hero />
      <About />
      <SportsGrid />
      <Duties />
      <EventsSection />
      <AwardsSection />
      <NewsSection />
      <Partners />
      <CtaBand />
    </>
  )
}
