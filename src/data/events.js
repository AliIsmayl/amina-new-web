/**
 * Yarış təqvimi.
 * `start` / `end` — ISO tarix. Komponentlər bunlara görə keçmiş/gələcək ayırır
 * və ən yaxın tədbir üçün geri sayım qurur.
 * `status`: 'upcoming' | 'done'  — hesablanır, lakin əl ilə də verilə bilər.
 * `level`: 'dunya' | 'avropa' | 'beynelxalq' | 'respublika'
 */

export const eventLevels = {
  dunya: 'Dünya çempionatı',
  avropa: 'Avropa çempionatı',
  beynelxalq: 'Beynəlxalq turnir',
  respublika: 'Respublika birinciliyi',
}

export const events = {
  number: '05',
  eyebrow: 'Təqvim',
  title: 'Yarış təqvimi',
  intro: 'Tarixi seçərək tədbirlər arasında keçid edin.',
  items: [
    {
      slug: 'gushtingiri-dunya-cempionati-2026',
      title: 'Gushtingiri Dünya Çempionatı',
      sport: 'Zorxana',
      level: 'dunya',
      start: '2026-08-22',
      end: '2026-08-23',
      city: 'Bakı, Azərbaycan',
      venue: 'Bakı İdman Sarayı',
      description:
        'Beynəlxalq Zorxana İdman Federasiyasının təşkilatçılığı ilə keçirilən dünya çempionatı. Azərbaycan milli komandası ev sahibi kimi bütün çəki dərəcələrində təmsil olunur.',
    },
    {
      slug: 'karakucak-dunya-sampionati-2026',
      title: 'Karakucak Güreşi Dünya Şampionatı',
      sport: 'Kəmər güləşi',
      level: 'dunya',
      start: '2026-09-15',
      end: '2026-09-16',
      city: 'Ankara, Türkiyə',
      venue: 'Bağlum Şəhid Hüseyin Demirtaş Stadionu, Keçiören',
      description:
        'Ənənəvi karakucak güləşi üzrə dünya şampionatı. Azərbaycan yığması böyüklər və gənclər arasında iştirak edir.',
    },
    {
      slug: 'qazaq-kuresi-dunya-cempionati-2026',
      title: 'Qazaq Küreşi Dünya Çempionatı',
      sport: 'Qazax kürəşi',
      level: 'dunya',
      start: '2026-10-09',
      end: '2026-10-11',
      city: 'Astana, Qazaxıstan',
      venue: 'Milli İdman Kompleksi',
      description:
        'Qazax kürəşi üzrə dünya çempionatı. Milli komanda kişi və qadın çəki dərəcələrində mübarizə aparır.',
    },
    {
      slug: 'yayladagi-turkiye-cempionati-2026',
      title: 'Ənənəvi Yayladağı Türkiyə Çempionatı',
      sport: 'Kəmər güləşi',
      level: 'beynelxalq',
      start: '2026-11-07',
      end: '2026-11-08',
      city: 'Hatay, Türkiyə',
      venue: 'Devrent Sosyal Tesisleri, Yayladağı',
      description:
        'Ənənəvi güləş növləri üzrə beynəlxalq turnir. Azərbaycan idmançıları dəvətli komanda kimi iştirak edir.',
    },
    {
      slug: 'respublika-birinciliyi-zorxana-2026',
      title: 'Zorxana üzrə Respublika Birinciliyi',
      sport: 'Zorxana',
      level: 'respublika',
      start: '2026-12-05',
      end: '2026-12-06',
      city: 'Bakı, Azərbaycan',
      venue: 'AMİNA Təlim Mərkəzi',
      description:
        'Milli yığmaya namizədlərin seçimi üçün əsas ölkədaxili yarış. Bütün regional bölmələr iştirak edir.',
    },
    {
      slug: 'ii-dunya-boyukler-gushtingiri-2026',
      title: 'II Dünya Böyüklər Gushtingiri Çempionatı',
      sport: 'Zorxana',
      level: 'dunya',
      start: '2026-05-16',
      end: '2026-05-18',
      city: 'Tehran, İran',
      venue: 'Azadi İdman Kompleksi',
      description:
        'Böyüklər arasında ikinci dünya çempionatı. Azərbaycan komandası komanda hesabında mükafatçılar sırasında yer aldı.',
      result: '3 qızıl · 2 gümüş · 4 bürünc',
    },
    {
      slug: 'kemer-gulesi-avropa-cempionati-2026',
      title: 'Kəmər Güləşi üzrə Avropa Çempionatı',
      sport: 'Kəmər güləşi',
      level: 'avropa',
      start: '2026-03-20',
      end: '2026-03-22',
      city: 'Bakı, Azərbaycan',
      venue: 'Bakı İdman Sarayı',
      description:
        'Avropa çempionatı Bakının ev sahibliyi ilə keçirildi. Milli komanda ümumkomanda hesabında ilk üçlükdə qərarlaşdı.',
      result: '5 qızıl · 3 gümüş · 6 bürünc',
    },
    {
      slug: 'milli-gules-yoldasliq-gorusu-2026',
      title: 'Kürəş və Azərbaycan Milli Güləşi üzrə Yoldaşlıq Görüşü',
      sport: 'Pəhləvan güləşi',
      level: 'respublika',
      start: '2026-02-09',
      end: '2026-02-09',
      city: 'Bakı, Azərbaycan',
      venue: 'AMİNA Təlim Mərkəzi',
      description:
        'Mövsümün açılışı münasibətilə keçirilən yoldaşlıq görüşü. Gənc idmançılar üçün ilk rəsmi meydan sınağı.',
      result: 'Yoldaşlıq görüşü',
    },
  ],
}

/**
 * Medal statistikası — beynəlxalq yarışlarda qazanılan mükafatlar.
 * `byYear` diaqram üçün, `highlights` mükafat kartları üçün.
 */
export const awards = {
  number: '06',
  eyebrow: 'Mükafatlar',
  title: 'Qazanılan medallar',
  intro:
    'Azərbaycan yığma komandasının müxtəlif yaş qrupları üzrə beynəlxalq yarışlarda qazandığı medalların sayı.',
  totals: { gold: 128, silver: 96, bronze: 141 },
  byYear: [
    { year: '2021', gold: 12, silver: 9, bronze: 14 },
    { year: '2022', gold: 16, silver: 11, bronze: 18 },
    { year: '2023', gold: 21, silver: 15, bronze: 22 },
    { year: '2024', gold: 25, silver: 18, bronze: 26 },
    { year: '2025', gold: 30, silver: 22, bronze: 31 },
    { year: '2026', gold: 24, silver: 21, bronze: 30 },
  ],
  highlights: [
    {
      medal: 'gold',
      athlete: 'Milli komanda',
      sport: 'Kəmər güləşi',
      event: 'Avropa Çempionatı, Bakı',
      year: '2026',
      note: 'Ümumkomanda hesabında ilk üçlük',
    },
    {
      medal: 'gold',
      athlete: 'Milli komanda',
      sport: 'Zorxana',
      event: 'II Dünya Böyüklər Çempionatı, Tehran',
      year: '2026',
      note: 'Komanda hesabında mükafatçı',
    },
    {
      medal: 'silver',
      athlete: 'Gənclər yığması',
      sport: 'Qazax kürəşi',
      event: 'Dünya Çempionatı, Astana',
      year: '2025',
      note: 'Gənclər arasında ikinci yer',
    },
  ],
}
