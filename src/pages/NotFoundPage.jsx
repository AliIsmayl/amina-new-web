import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import Logo from '../components/Logo'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Səhifə tapılmadı')

  return (
    <section className="bg-base relative grid min-h-[80vh] place-items-center overflow-hidden px-5 py-32">
      <div className="field-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="gold-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative text-center">
        <Logo className="mx-auto size-16 opacity-70" />
        <p className="gold-text mt-8 text-7xl font-bold sm:text-8xl">404</p>
        <h1 className="text-fg mt-5 text-2xl font-semibold sm:text-3xl">Səhifə tapılmadı</h1>
        <p className="text-fg-muted mx-auto mt-4 max-w-md text-pretty">
          Axtardığınız ünvan mövcud deyil və ya dəyişdirilib.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/" size="lg" icon={ArrowLeft}>
            Ana səhifə
          </Button>
          <Button to="/idman-novleri" variant="outline" size="lg">
            İdman növləri
          </Button>
        </div>
      </div>
    </section>
  )
}
