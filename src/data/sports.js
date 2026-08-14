/**
 * İdman növləri.
 * `group`: 'milli' → Azərbaycanın milli növləri, 'xalq' → digər xalqların növləri.
 * `slug` marşrut ünvanında istifadə olunur: /idman-novleri/:slug
 */

export const sports = {
  number: '04',
  eyebrow: 'İdman növləri',
  title: 'Bir assosiasiya, on bir meydan',
  intro:
    'Beş milli idman növü ilə yanaşı, türkdilli və digər xalqların ənənəvi güləş növləri də assosiasiyanın strukturunda fəaliyyət göstərir.',
  groups: {
    milli: 'Milli idman növləri',
    xalq: 'Digər xalqların idman növləri',
  },
  // Kart etiketləri üçün qısa forma — uzun ad kartın enindən çıxır
  groupsShort: {
    milli: 'Milli',
    xalq: 'Digər xalqlar',
  },
  items: [
    {
      slug: 'zorxana',
      icon: 'Dumbbell',
      group: 'milli',
      name: 'Zorxana',
      short: 'Güc evi',
      featured: true,
      description:
        'Assosiasiyanın aparıcı növü. Ağır alətlərlə — mil, kabbadə, sang — ritmik musiqi müşayiəti ilə icra olunan qədim güc idmanı. Fiziki hazırlıqla yanaşı intizam və mənəvi tərbiyə sistemidir.',
      facts: [
        { label: 'Beynəlxalq qurum', value: 'BZİF' },
        { label: 'Üzvlük ili', value: '2007' },
        { label: 'Üzv dövlət', value: '52' },
      ],
    },
    {
      slug: 'pehlevan-gulesi',
      icon: 'Swords',
      group: 'milli',
      name: 'Pəhləvan güləşi',
      short: 'Milli güləş',
      featured: true,
      description:
        'Azərbaycan pəhləvanlıq ənənəsinin döyüş forması. Zorxana ilə birlikdə assosiasiyanın iki aparıcı istiqamətindən biridir və beynəlxalq turnirlərdə geniş təmsil olunur.',
      facts: [
        { label: 'Statuslu növ', value: 'Milli' },
        { label: 'Yaş qrupu', value: 'Bütün' },
      ],
    },
    {
      slug: 'covgen',
      icon: 'Flag',
      group: 'milli',
      name: 'Çövgən',
      short: 'Atüstü oyun',
      featured: true,
      description:
        'Qarabağ atları üzərində oynanan qədim atüstü komanda oyunu. UNESCO-nun qeyri-maddi mədəni irs siyahısında Azərbaycanın adı ilə qeydə alınıb.',
      facts: [
        { label: 'Mədəni irs', value: 'UNESCO' },
        { label: 'Format', value: 'Komanda' },
      ],
    },
    {
      slug: 'nerd',
      icon: 'Dices',
      group: 'milli',
      name: 'Nərd',
      short: 'Zəka oyunu',
      description:
        'Şərqin ən qədim strategiya oyunlarından biri. Assosiasiya nərd üzrə respublika birinciliklərini və rayon bölmələrinin fəaliyyətini əlaqələndirir.',
      facts: [
        { label: 'Növ', value: 'Zehni idman' },
        { label: 'Format', value: 'Fərdi' },
      ],
    },
    {
      slug: 'muteherrik-oyunlar',
      icon: 'Users',
      group: 'milli',
      name: 'Mütəhərrik oyunlar',
      short: 'Xalq oyunları',
      description:
        'Uşaq və gənclər arasında geniş yayılmış ənənəvi hərəki xalq oyunları toplusu. Kütləvi idmana cəlbetmə və ilkin hazırlıq mərhələsinin əsasını təşkil edir.',
      facts: [
        { label: 'Hədəf', value: 'Kütləvilik' },
        { label: 'Yaş qrupu', value: 'Uşaq / gənc' },
      ],
    },
    {
      slug: 'kemer-gulesi',
      icon: 'Shield',
      group: 'xalq',
      name: 'Kəmər güləşi',
      short: 'Türkdilli xalqların güləşi',
      featured: true,
      description:
        'Türkdilli xalqların güləş növlərinin birləşdirilmiş forması. Güləşçilər bir-birinin kəmərindən tutaraq mübarizə aparır. Avropa və dünya çempionatları müntəzəm keçirilir.',
      facts: [
        { label: 'Miqyas', value: 'Beynəlxalq' },
        { label: 'Bakı', value: 'Avropa çempionatı' },
      ],
    },
    {
      slug: 'aba-gulesi',
      icon: 'Flame',
      group: 'xalq',
      name: 'ABA güləşi',
      short: 'Qədim türk güləşi',
      description:
        'Qədim türk güləş ənənəsinə əsaslanan növ. Xüsusi geyim və kəmərlə icra olunur, beynəlxalq turnirlərdə ayrıca proqram kimi təmsil edilir.',
      facts: [{ label: 'Mənşə', value: 'Türk' }],
    },
    {
      slug: 'alis-gulesi',
      icon: 'Zap',
      group: 'xalq',
      name: 'Alış güləşi',
      short: 'Qırğız milli idmanı',
      description:
        'Qırğızıstanın milli güləş növü. Dünya Köçəri Oyunlarının əsas proqram növlərindən biridir və assosiasiyada müntəzəm hazırlıq aparılır.',
      facts: [{ label: 'Mənşə', value: 'Qırğızıstan' }],
    },
    {
      slug: 'qazax-kuresi',
      icon: 'Trophy',
      group: 'xalq',
      name: 'Qazax kürəşi',
      short: 'Qazax güləşi',
      description:
        'Qazaxıstanın milli güləş növü. Ayaqüstü mübarizə və kəmərdən tutuş prinsipinə əsaslanır. Dünya çempionatlarında Azərbaycan komandası iştirak edir.',
      facts: [{ label: 'Mənşə', value: 'Qazaxıstan' }],
    },
    {
      slug: 'mas-reslinq',
      icon: 'Activity',
      group: 'xalq',
      name: 'Mas-reslinq',
      short: 'Yakutiya milli idmanı',
      description:
        'Yakutiyanın milli güc idmanı. İki rəqib oturaq vəziyyətdə taxta çubuğu bir-birindən dartıb almağa çalışır. Güc və dözümlülük növüdür.',
      facts: [{ label: 'Mənşə', value: 'Yakutiya' }],
    },
    {
      slug: 'sumo',
      icon: 'Circle',
      group: 'xalq',
      name: 'Sumo',
      short: 'Yapon güləşi',
      description:
        'Yaponiyanın ənənəvi güləş növü. Həvəskar sumo beynəlxalq səviyyədə yayılıb və assosiasiyanın proqramında yer alır.',
      facts: [{ label: 'Mənşə', value: 'Yaponiya' }],
    },
    {
      slug: 'ssirim',
      icon: 'Medal',
      group: 'xalq',
      name: 'Ssırım',
      short: 'Koreya güləşi',
      description:
        'Koreyanın ənənəvi güləş növü (ssireum). Bel və bud kəməri ilə tutuş əsasında qum meydanında keçirilir.',
      facts: [{ label: 'Mənşə', value: 'Koreya' }],
    },
  ],
}
