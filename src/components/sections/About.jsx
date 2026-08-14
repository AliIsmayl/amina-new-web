import { ArrowRight, Users } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Counter from '../ui/Counter'
import Button from '../ui/Button'
import Poster from '../ui/Poster'
import { about } from '../../data'

export default function About() {
  return (
    <section id="haqqimizda" className="bg-base relative overflow-hidden py-20 lg:py-28">
      <div className="field-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Mətn */}
          <div>
            <SectionHeading
              number={about.number}
              eyebrow={about.eyebrow}
              title={about.title}
            />

            <div className="mt-8 space-y-5">
              {about.paragraphs.map((text, i) => (
                <Reveal key={i} delay={0.08 * i} as="p" className="text-fg-muted leading-relaxed">
                  {text}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
              <Button to="/haqqimizda" variant="outline" icon={ArrowRight}>
                Daha ətraflı
              </Button>
              <Button to="/tariximiz" variant="ghost">
                Tariximiz
              </Button>
            </Reveal>
          </div>

          {/* Şəkil + statistika */}
          <div className="flex flex-col gap-8">
            <Reveal
              delay={0.1}
              className="group rounded-card border-line-subtle relative aspect-[4/3] overflow-hidden border"
            >
              <Poster
                src="/images/haqqimizda.jpg"
                alt="AMİNA yığma komandası"
                seed="haqqimizda"
                icon={Users}
                label="Milli yığma komanda"
              />
              <div
                className="from-photo-veil absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                aria-hidden="true"
              />
            </Reveal>

            <dl className="grid grid-cols-2 gap-px overflow-hidden">
              {about.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={0.06 * i}
                  className="border-line-subtle bg-card/40 rounded-card border p-5"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="text-accent-text text-3xl font-bold">
                      <Counter to={stat.value} />
                    </span>
                    <span className="text-fg-muted mt-1 block text-xs leading-snug">
                      {stat.label}
                    </span>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
