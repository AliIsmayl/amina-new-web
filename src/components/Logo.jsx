/**
 * AMİNA-nın rəsmi emblemi.
 *
 * Mənbə: assosiasiyanın öz loqosu (`public/logo.png` — emblem + adı).
 * `public/logo-mark.png` həmin fayldan kəsilmiş yalnız emblem hissəsidir;
 * kvadrat olduğu üçün başlıq, altlıq və yüklənmə ekranında eyni işləyir.
 */
export default function Logo({ className = 'size-10', title = 'AMİNA emblemi' }) {
  return (
    <img
      src="/logo-mark.png"
      alt={title}
      width="512"
      height="512"
      decoding="async"
      className={`object-contain ${className}`}
    />
  )
}
