import { ArrowRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'

/** Səhifə sonu çağırış zolağı. */
export default function CtaBand({
  title = 'Milli idmanımızın bir hissəsi olun',
  text = 'Bölmə açılışı, yarışlarda iştirak və əməkdaşlıq təklifləri üçün bizimlə əlaqə saxlayın.',
  primary = { label: 'Əlaqə saxla', href: '/elaqe' },
  secondary = { label: 'İdman növləri', href: '/idman-novleri' },
}) {
  return (
    <section className="bg-base relative overflow-hidden py-20 lg:py-24">
      <div className="navy-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="field-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="border-line rounded-card bg-card/50 relative overflow-hidden border p-10 text-center backdrop-blur-sm lg:p-16">
          <div className="gold-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-fg mx-auto max-w-2xl text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="text-fg-muted mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty">
              {text}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button to={primary.href} size="lg" icon={ArrowRight}>
                {primary.label}
              </Button>
              {secondary && (
                <Button to={secondary.href} variant="outline" size="lg">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
