/**
 * Brend, naviqasiya və əlaqə məlumatları.
 * Komponentlər mətni yalnız buradan oxuyur — dizayn ilə məzmun ayrıdır.
 */

export const site = {
  short: 'AMİNA',
  name: 'Azərbaycan Milli İdman Növləri Assosiasiyası',
  tagline: 'Milli irs, beynəlxalq meydan',
  founded: 2005,
  url: 'https://amina-azif.az',
  email: 'info@amina-azif.az',
  phone: '+994 12 000 00 00',
  address: 'Bakı şəhəri, Azərbaycan',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
}

/**
 * Naviqasiya. `children` olan bənd açılan menyu kimi göstərilir.
 */
export const nav = {
  links: [
    { label: 'Ana səhifə', href: '/' },
    {
      label: 'Assosiasiya',
      href: '/haqqimizda',
      children: [
        { label: 'Haqqımızda', href: '/haqqimizda' },
        { label: 'Tariximiz', href: '/tariximiz' },
        { label: 'Rəhbərlik', href: '/rehberlik' },
        { label: 'İcraiyyə Komitəsi', href: '/icraiyye-komitesi' },
      ],
    },
    { label: 'İdman növləri', href: '/idman-novleri' },
    {
      label: 'Heyət',
      href: '/idmancilar',
      children: [
        { label: 'İdmançılar', href: '/idmancilar' },
        { label: 'Məşqçilər', href: '/mesqciler' },
        { label: 'Hakimlər', href: '/hakimler' },
      ],
    },
    { label: 'Təqvim', href: '/teqvim' },
    { label: 'Mükafatlar', href: '/mukafatlar' },
    { label: 'Xəbərlər', href: '/xeberler' },
    { label: 'Qalereya', href: '/qalereya' },
  ],
  cta: { label: 'Əlaqə', href: '/elaqe' },
}

export const footer = {
  description:
    'Azərbaycan Milli İdman Növləri Assosiasiyası — milli və xalq idman növlərinin inkişafı, ölkədaxili və beynəlxalq yarışların təşkili, milli yığma komandaların hazırlanması.',
  columns: [
    {
      title: 'Assosiasiya',
      links: [
        { label: 'Haqqımızda', href: '/haqqimizda' },
        { label: 'Tariximiz', href: '/tariximiz' },
        { label: 'Rəhbərlik', href: '/rehberlik' },
        { label: 'İcraiyyə Komitəsi', href: '/icraiyye-komitesi' },
      ],
    },
    {
      title: 'İdman',
      links: [
        { label: 'İdman növləri', href: '/idman-novleri' },
        { label: 'İdmançılar', href: '/idmancilar' },
        { label: 'Məşqçilər', href: '/mesqciler' },
        { label: 'Hakimlər', href: '/hakimler' },
      ],
    },
    {
      title: 'Məlumat',
      links: [
        { label: 'Yarış təqvimi', href: '/teqvim' },
        { label: 'Mükafatlar', href: '/mukafatlar' },
        { label: 'Xəbərlər', href: '/xeberler' },
        { label: 'Qalereya', href: '/qalereya' },
      ],
    },
  ],
  socialTitle: 'Sosial şəbəkələrimiz',
  copyright: `© ${new Date().getFullYear()} ${site.name}. Bütün hüquqlar qorunur.`,
}

/** Ana səhifənin baş bölməsi. */
export const hero = {
  eyebrow: 'Azərbaycan Milli İdman Növləri Assosiasiyası',
  titleLines: ['Milli irsimiz —', 'beynəlxalq meydanda'],
  subtitle:
    'Zorxana, pəhləvan güləşi, çövgən, nərd və mütəhərrik oyunlar. Əsrlərin yadigarı olan idman növlərini bu gün dünya çempionatlarının meydanına çıxarırıq.',
  primaryCta: { label: 'İdman növlərimiz', href: '/idman-novleri' },
  secondaryCta: { label: 'Yarış təqvimi', href: '/teqvim' },
  stats: [
    { value: 11, suffix: '', label: 'İdman növü' },
    { value: 52, suffix: '', label: 'BZİF üzv dövləti' },
    { value: 2007, prefix: '', label: 'BZİF üzvlüyü', raw: true },
  ],
}

/** Milli banner — dövlət rəhbərliyi. */
export const nationalBanner = [
  { name: 'İlham Əliyev', role: 'Azərbaycan Respublikasının Prezidenti' },
  { name: 'Mehriban Əliyeva', role: 'Azərbaycan Respublikasının Birinci vitse-prezidenti' },
]

export const partners = {
  eyebrow: 'Tərəfdaşlarımız',
  title: 'Bizi dəstəkləyən qurumlar',
  items: [
    { name: 'Heydər Əliyev Fondu', note: 'Baş dəstəkçi' },
    { name: 'Gənclər və İdman Nazirliyi', note: 'Dövlət tərəfdaşı' },
    { name: 'Milli Olimpiya Komitəsi', note: 'Əməkdaşlıq' },
    { name: 'Beynəlxalq Zorxana İdman Federasiyası', note: 'BZİF — 52 dövlət' },
  ],
}
