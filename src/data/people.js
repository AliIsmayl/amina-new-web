/**
 * ⚠️ NÜMUNƏ MƏLUMATLARI — struktur real, adlar şərtidir.
 * Rəhbərlik, idmançı, məşqçi və hakim siyahılarını assosiasiyanın rəsmi
 * məlumatları ilə əvəz edin. Sahə adlarını dəyişməyin — komponentlər onlara baxır.
 *
 * photo: '/images/people/....jpg' — fayl yoxdursa avtomatik monoqram göstərilir.
 */

export const leadership = {
  number: '07',
  eyebrow: 'Rəhbərlik',
  title: 'Assosiasiyanın rəhbərliyi',
  members: [
    {
      name: 'Ad Soyad',
      role: 'Assosiasiyanın Prezidenti',
      bio: 'Milli idman növlərinin inkişafı üzrə strateji istiqamətlərin müəyyənləşdirilməsi və beynəlxalq təmsilçilik.',
      photo: '/images/people/prezident.jpg',
    },
    {
      name: 'Ad Soyad',
      role: 'Baş katib',
      bio: 'Assosiasiyanın gündəlik fəaliyyətinin əlaqələndirilməsi, sənədləşmə və regional bölmələrlə iş.',
      photo: '/images/people/bas-katib.jpg',
    },
    {
      name: 'Ad Soyad',
      role: 'Vitse-prezident, idman işləri üzrə',
      bio: 'Yarış təqviminin formalaşdırılması, yığma komandaların hazırlıq prosesinə nəzarət.',
      photo: '/images/people/vitse-prezident.jpg',
    },
    {
      name: 'Ad Soyad',
      role: 'Beynəlxalq əlaqələr üzrə məsul',
      bio: 'BZİF və digər beynəlxalq federasiyalarla əməkdaşlıq, xarici turnirlərin təşkili.',
      photo: '/images/people/beynelxalq.jpg',
    },
  ],
}

export const committee = {
  number: '08',
  eyebrow: 'İcraiyyə Komitəsi',
  title: 'İcraiyyə Komitəsinin üzvləri',
  intro:
    'İcraiyyə Komitəsi assosiasiyanın illik iş planını, yarış əsasnamələrini və yığma komanda tərkiblərini təsdiq edir.',
  members: [
    { name: 'Ad Soyad', role: 'Komitə sədri', region: 'Bakı' },
    { name: 'Ad Soyad', role: 'Üzv — zorxana üzrə', region: 'Bakı' },
    { name: 'Ad Soyad', role: 'Üzv — pəhləvan güləşi üzrə', region: 'Gəncə' },
    { name: 'Ad Soyad', role: 'Üzv — çövgən üzrə', region: 'Ağdam' },
    { name: 'Ad Soyad', role: 'Üzv — nərd üzrə', region: 'Sumqayıt' },
    { name: 'Ad Soyad', role: 'Üzv — hakimlər kollegiyası', region: 'Bakı' },
    { name: 'Ad Soyad', role: 'Üzv — regional bölmələr', region: 'Şəki' },
    { name: 'Ad Soyad', role: 'Üzv — gənclər siyasəti', region: 'Lənkəran' },
  ],
}

export const athletes = {
  number: '09',
  eyebrow: 'İdmançılar',
  title: 'Milli yığma komandamız',
  intro: 'Beynəlxalq yarışlarda Azərbaycanı təmsil edən idmançılar.',
  members: [
    {
      name: 'Ad Soyad',
      sport: 'Zorxana',
      weight: '+100 kq',
      region: 'Bakı',
      medals: { gold: 4, silver: 2, bronze: 1 },
      photo: '/images/people/idmanci-01.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Zorxana',
      weight: '90 kq',
      region: 'Sumqayıt',
      medals: { gold: 3, silver: 3, bronze: 2 },
      photo: '/images/people/idmanci-02.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Pəhləvan güləşi',
      weight: '82 kq',
      region: 'Gəncə',
      medals: { gold: 5, silver: 1, bronze: 2 },
      photo: '/images/people/idmanci-03.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Kəmər güləşi',
      weight: '75 kq',
      region: 'Bakı',
      medals: { gold: 2, silver: 4, bronze: 3 },
      photo: '/images/people/idmanci-04.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Kəmər güləşi',
      weight: '68 kq',
      region: 'Şəki',
      medals: { gold: 3, silver: 2, bronze: 4 },
      photo: '/images/people/idmanci-05.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Qazax kürəşi',
      weight: '100 kq',
      region: 'Lənkəran',
      medals: { gold: 1, silver: 3, bronze: 5 },
      photo: '/images/people/idmanci-06.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Mas-reslinq',
      weight: '80 kq',
      region: 'Bakı',
      medals: { gold: 2, silver: 2, bronze: 2 },
      photo: '/images/people/idmanci-07.jpg',
    },
    {
      name: 'Ad Soyad',
      sport: 'Sumo',
      weight: '+115 kq',
      region: 'Mingəçevir',
      medals: { gold: 1, silver: 1, bronze: 3 },
      photo: '/images/people/idmanci-08.jpg',
    },
  ],
}

export const coaches = {
  number: '10',
  eyebrow: 'Məşqçilər',
  title: 'Məşqçi heyəti',
  intro: 'Yığma komandaların hazırlığına cavabdeh mütəxəssislər.',
  members: [
    { name: 'Ad Soyad', role: 'Baş məşqçi', sport: 'Zorxana', region: 'Bakı' },
    { name: 'Ad Soyad', role: 'Məşqçi', sport: 'Pəhləvan güləşi', region: 'Gəncə' },
    { name: 'Ad Soyad', role: 'Məşqçi', sport: 'Kəmər güləşi', region: 'Bakı' },
    { name: 'Ad Soyad', role: 'Gənclər üzrə məşqçi', sport: 'Qazax kürəşi', region: 'Sumqayıt' },
    { name: 'Ad Soyad', role: 'Fiziki hazırlıq üzrə', sport: 'Ümumi', region: 'Bakı' },
    { name: 'Ad Soyad', role: 'Məşqçi', sport: 'Çövgən', region: 'Ağdam' },
  ],
}

export const referees = {
  number: '11',
  eyebrow: 'Hakimlər',
  title: 'Hakimlər kollegiyası',
  intro: 'Respublika və beynəlxalq yarışlarda fəaliyyət göstərən hakimlər.',
  members: [
    { name: 'Ad Soyad', category: 'Beynəlxalq dərəcəli hakim', sport: 'Zorxana', region: 'Bakı' },
    {
      name: 'Ad Soyad',
      category: 'Beynəlxalq dərəcəli hakim',
      sport: 'Kəmər güləşi',
      region: 'Bakı',
    },
    {
      name: 'Ad Soyad',
      category: 'Respublika dərəcəli hakim',
      sport: 'Pəhləvan güləşi',
      region: 'Gəncə',
    },
    { name: 'Ad Soyad', category: 'Respublika dərəcəli hakim', sport: 'Nərd', region: 'Sumqayıt' },
    { name: 'Ad Soyad', category: 'Respublika dərəcəli hakim', sport: 'Çövgən', region: 'Ağdam' },
    { name: 'Ad Soyad', category: 'Beynəlxalq dərəcəli hakim', sport: 'Sumo', region: 'Bakı' },
  ],
}
