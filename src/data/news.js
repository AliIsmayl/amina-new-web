/**
 * Xəbərlər və qalereya.
 * ⚠️ Mətnlər nümunədir — assosiasiyanın real xəbərləri ilə əvəz edin.
 * `cover` faylı yoxdursa avtomatik gradient örtük göstərilir.
 */

export const news = {
  number: '12',
  eyebrow: 'Xəbərlər',
  title: 'Son xəbərlər',
  allLabel: 'Bütün xəbərlər',
  readLabel: 'Daha ətraflı',
  items: [
    {
      slug: 'gushtingiri-dunya-cempionati-bakida',
      date: '2026-08-01',
      category: 'Yarış',
      title: 'Gushtingiri Dünya Çempionatı Bakıda keçiriləcək',
      excerpt:
        'Beynəlxalq Zorxana İdman Federasiyasının təşkilatçılığı ilə dünya çempionatı avqustun 22–23-də Bakı İdman Sarayında keçiriləcək.',
      cover: '/images/news/dunya-cempionati.jpg',
      body: [
        'Beynəlxalq Zorxana İdman Federasiyasının (BZİF) təqviminə uyğun olaraq Gushtingiri üzrə Dünya Çempionatı avqustun 22–23-də Bakı İdman Sarayında keçiriləcək.',
        'Yarışda 52 üzv dövlətdən idmançıların iştirakı gözlənilir. Azərbaycan milli komandası ev sahibi statusunda bütün çəki dərəcələrində təmsil olunacaq.',
        'Hazırlıq prosesi AMİNA Təlim Mərkəzində davam edir. Komandanın son tərkibi respublika birinciliyinin nəticələrinə əsasən müəyyənləşdiriləcək.',
      ],
    },
    {
      slug: 'kemer-gulesi-avropa-cempionati-neticeleri',
      date: '2026-03-23',
      category: 'Nəticə',
      title: 'Kəmər güləşi üzrə Avropa Çempionatının nəticələri',
      excerpt:
        'Bakıda keçirilən Avropa Çempionatında milli komandamız 5 qızıl, 3 gümüş və 6 bürünc medal qazandı.',
      cover: '/images/news/avropa-cempionati.jpg',
      body: [
        'Martın 20–22-də Bakı İdman Sarayında kəmər güləşi üzrə Avropa Çempionatı keçirildi.',
        'Azərbaycan yığması ümumilikdə 14 medal — 5 qızıl, 3 gümüş və 6 bürünc — qazanaraq ümumkomanda hesabında ilk üçlükdə qərarlaşdı.',
        'Çempionatda Avropanın 20-dən çox ölkəsindən idmançı iştirak edib.',
      ],
    },
    {
      slug: 'zorxana-regional-bolmeler',
      date: '2026-02-14',
      category: 'İnkişaf',
      title: 'Regionlarda yeni zorxana bölmələri açılır',
      excerpt:
        'Assosiasiya şəhər və rayonlarda yeni bölmələrin yaradılması və maddi-texniki bazanın möhkəmləndirilməsi istiqamətində işləri davam etdirir.',
      cover: '/images/news/regional-bolmeler.jpg',
      body: [
        'Milli idman növlərinin kütləviliyinin artırılması məqsədilə assosiasiya regionlarda yeni bölmələrin açılması üzrə proqramı davam etdirir.',
        'Yeni bölmələr üçün alət və avadanlıq təchizatı, həmçinin yerli məşqçi kadrların hazırlanması nəzərdə tutulub.',
      ],
    },
    {
      slug: 'genc-idmancilar-ucun-teqaud',
      date: '2026-01-20',
      category: 'Elan',
      title: 'Qabiliyyətli tələbələr üçün təqaüd proqramı',
      excerpt:
        'Ali məktəbdə təhsil alan, milli idman növləri üzrə qabiliyyətli tələbələr üçün təqaüd təyin edilir.',
      cover: '/images/news/teqaud.jpg',
      body: [
        'Assosiasiyanın nizamnaməsinə uyğun olaraq, ali məktəbdə təhsil alan və milli idman növləri üzrə yüksək nəticələr göstərən tələbələr üçün təqaüd proqramı elan edilir.',
        'Müraciətlər assosiasiyanın rəsmi elektron poçtu vasitəsilə qəbul olunur.',
      ],
    },
    {
      slug: 'covgen-unesco-irsi',
      date: '2025-12-11',
      category: 'Mədəniyyət',
      title: 'Çövgən — atüstü oyunun müasir meydanı',
      excerpt:
        'UNESCO-nun qeyri-maddi mədəni irs siyahısına daxil olan çövgən üzrə yeni hazırlıq mərkəzi fəaliyyətə başlayır.',
      cover: '/images/news/covgen.jpg',
      body: [
        'Qarabağ atları üzərində oynanan çövgən oyunu Azərbaycanın ən qədim atüstü komanda oyunlarındandır.',
        'Assosiasiya oyunun bərpası və gənc nəslə ötürülməsi istiqamətində işləri gücləndirir.',
      ],
    },
    {
      slug: 'hakimler-ucun-seminar',
      date: '2025-11-05',
      category: 'Təlim',
      title: 'Hakimlər üçün beynəlxalq seminar keçirildi',
      excerpt:
        'Hakimlər kollegiyasının üzvləri üçün yeni yarış qaydaları üzrə ixtisasartırma seminarı təşkil olundu.',
      cover: '/images/news/seminar.jpg',
      body: [
        'Seminarda beynəlxalq və respublika dərəcəli hakimlər iştirak edib.',
        'Proqrama yeni qiymətləndirmə qaydaları, video-təkrar sistemi və protokol tərtibatı daxil edilib.',
      ],
    },
  ],
}

export const gallery = {
  number: '13',
  eyebrow: 'Qalereya',
  title: 'Foto və video',
  tabs: { photo: 'Şəkillər', video: 'Videolar' },
  photos: [
    { src: '/images/gallery/01.jpg', caption: 'Dünya Çempionatı — açılış mərasimi' },
    { src: '/images/gallery/02.jpg', caption: 'Zorxana — mil məşqi' },
    { src: '/images/gallery/03.jpg', caption: 'Kəmər güləşi finalı' },
    { src: '/images/gallery/04.jpg', caption: 'Milli komanda mükafatlandırma' },
    { src: '/images/gallery/05.jpg', caption: 'Çövgən — meydan görüntüsü' },
    { src: '/images/gallery/06.jpg', caption: 'Gənclər birinciliyi' },
    { src: '/images/gallery/07.jpg', caption: 'Pəhləvan güləşi — yarı final' },
    { src: '/images/gallery/08.jpg', caption: 'Hakimlər seminarı' },
  ],
  videos: [
    { id: '', title: 'Zorxana nədir — reportaj', duration: '4:12' },
    { id: '', title: 'Avropa Çempionatı — xülasə', duration: '6:38' },
    { id: '', title: 'Milli komanda hazırlıq düşərgəsi', duration: '3:05' },
  ],
}

export const contact = {
  number: '14',
  eyebrow: 'Əlaqə',
  title: 'Bizimlə əlaqə saxlayın',
  subtitle:
    'Yarışlarda iştirak, bölmə açılışı və əməkdaşlıq təklifləri üçün formanı doldurun — komandamız sizinlə əlaqə saxlayacaq.',
  addressTitle: 'Ünvanımız',
  fields: {
    name: { label: 'Ad, soyad', placeholder: 'Adınız və soyadınız' },
    email: { label: 'E-poçt', placeholder: 'numune@mail.az' },
    phone: { label: 'Telefon', placeholder: '+994 XX XXX XX XX' },
    subject: { label: 'Mövzu', placeholder: 'Müraciətin mövzusu' },
    message: { label: 'Mesaj', placeholder: 'Mesajınızı yazın…' },
  },
  submitLabel: 'Mesajı göndər',
  requiredError: 'Bu sahə mütləqdir',
  emailError: 'Düzgün e-poçt daxil edin',
  successNote: 'Müraciətiniz qeydə alındı. Tezliklə sizinlə əlaqə saxlayacağıq.',
}
