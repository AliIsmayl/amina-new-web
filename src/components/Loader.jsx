import Logo from './Logo'

/**
 * Səhifə keçidləri arasındakı yüklənmə ekranı.
 * İki əks istiqamətdə dönən halqa — medal/dəfnə hissi.
 */
export default function Loader({ full = true, label = 'Yüklənir' }) {
  return (
    <div
      className={`flex items-center justify-center ${full ? 'min-h-[70vh]' : 'py-24'}`}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex size-28 items-center justify-center">
        {/* xarici halqa */}
        <span className="border-gold/25 border-t-gold ring-spin absolute inset-0 rounded-full border-2" />
        {/* daxili halqa — əks istiqamət */}
        <span className="border-navy-light/20 border-b-navy-light ring-spin-rev absolute inset-3 rounded-full border" />
        <Logo className="loader-pulse size-12" title="" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
}
