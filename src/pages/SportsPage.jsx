import { useState } from 'react'
import PageHero from '../components/PageHero'
import SportsGrid from '../components/sections/SportsGrid'
import CtaBand from '../components/sections/CtaBand'
import FilterBar from '../components/ui/FilterBar'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { sports } from '../data'

export default function SportsPage() {
  usePageTitle('İdman növləri')
  const { data } = useResource('sports')
  const [group, setGroup] = useState('all')

  const options = [
    { value: 'all', label: 'Hamısı', count: data.length },
    {
      value: 'milli',
      label: sports.groups.milli,
      count: data.filter((s) => s.group === 'milli').length,
    },
    {
      value: 'xalq',
      label: sports.groups.xalq,
      count: data.filter((s) => s.group === 'xalq').length,
    },
  ]

  const visible = group === 'all' ? data : data.filter((s) => s.group === group)

  return (
    <>
      <PageHero
        eyebrow={sports.eyebrow}
        title={sports.title}
        intro={sports.intro}
        breadcrumbs={[{ label: 'İdman növləri' }]}
      >
        <FilterBar options={options} value={group} onChange={setGroup} label="İdman növü qrupu" />
      </PageHero>

      <SportsGrid key={group} items={visible} showHeading={false} />

      <CtaBand
        title="Bölmə açmaq istəyirsiniz?"
        text="Regionlarda yeni bölmələrin yaradılması üçün assosiasiya ilə əlaqə saxlayın."
        secondary={{ label: 'Yarış təqvimi', href: '/teqvim' }}
      />
    </>
  )
}
