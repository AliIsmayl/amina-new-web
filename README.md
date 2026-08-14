# AMİNA — Azərbaycan Milli İdman Növləri Assosiasiyası

Assosiasiyanın rəsmi saytı. React + Vite + Tailwind CSS 4 + Framer Motion.

## İşə salmaq

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ qovluğuna yığır
npm run preview  # yığılmış versiyanı yoxlayır
```

## Struktur

```
src/
  data/          ← BÜTÜN MƏTN VƏ MƏLUMAT BURADADIR
    site.js        brend, menyu, altlıq, hero, tərəfdaşlar
    about.js       haqqımızda, vəzifələr, tarix xətti
    sports.js      idman növləri
    events.js      yarış təqvimi + medal statistikası
    people.js      rəhbərlik, komitə, idmançı, məşqçi, hakim
    news.js        xəbərlər, qalereya, əlaqə formasının mətnləri
    index.js       data qatı — statik ↔ API keçidi
  components/
    sections/    ana səhifə bölmələri
    ui/          təkrar istifadə olunan elementlər
  pages/         marşrutlara uyğun səhifələr
  lib/           tarix formatlama, ikon reyestri
  theme/         açıq/tünd rejim
```

**Məzmunu dəyişmək üçün yalnız `src/data/` qovluğuna toxunmaq kifayətdir.**
Komponentlər mətni birbaşa saxlamır.

## Şəkillər

Hazırda şəkil faylları yoxdur — hər şəkil yerinə brend rənglərində avtomatik
gradient və ikon çəkilir (`src/components/ui/Poster.jsx`). Real fotoları
əlavə etmək üçün faylları bu adlarla `public/` altına qoyun:

| Yol | Təyinat |
|---|---|
| `public/images/hero.jpg` | ana səhifənin fon şəkli |
| `public/images/haqqimizda.jpg` | «Haqqımızda» bölməsi |
| `public/images/sports/<slug>.jpg` | idman növü (məs. `zorxana.jpg`) |
| `public/images/news/<ad>.jpg` | xəbər örtüyü (`news.js`-dəki `cover`) |
| `public/images/people/<ad>.jpg` | şəxs foto (`people.js`-dəki `photo`) |
| `public/images/gallery/01.jpg` … | qalereya |

Fayl qoyulan kimi avtomatik görünür — kodda dəyişiklik lazım deyil.
Fayl yoxdursa və ya yüklənmirsə, ehtiyat gradient geri qayıdır.

## Backend / admin panel qoşmaq

Sayt hazırda statik məzmunla işləyir, lakin data qatı hazırdır.
Backend qaldırıldıqda kök qovluqda `.env` faylı yaradın:

```
VITE_API_URL=https://sizin-backend.example.com
```

Bundan sonra siyahılar avtomatik API-dən gəlir — **heç bir komponenti
dəyişmək lazım deyil**. Endpoint adları `src/data/index.js` faylındakı
`resources` obyektindədir və köhnə backend-in adlarına uyğun saxlanılıb
(`/idmanNovleri`, `/xeberler`, `/idmanci`, `/mesqci`, `/hakim`,
`/rehberlik`, `/komitet`, `/yaris`, `/medal`, `/foto`, `/video`).
Yeni resurs əlavə etmək üçün həmin obyektə bir sətir yazmaq kifayətdir.

Əlaqə forması `POST /contact` ünvanına göndərir; API bağlıdırsa uğurlu
cavab simulyasiya olunur.

## Dizayn sistemi

Bütün rənglər `src/index.css` faylındakı tokenlərdədir. Açıq rejim yalnız
token dəyərlərini əvəz edir — utility sinifləri eynidir.

- Səthlər: `base` → `section` → `card` → `elevated`
- Akesent: `gold` (qızılı, hər iki rejimdə sabit), `navy` (brend göyü)
- `light*` tokenləri **kontrast panel** üçündür: tünd rejimdə açıq, açıq
  rejimdə tünd olur — bölmələrin növbələşmə ritmi qorunur.

Medal diaqramının rəngləri (`--color-chart-*`) hər iki rejim üçün ayrıca
yoxlanılıb: işıqlıq zolağı, xroma həddi, rəng korluğunda ayırdetmə və
səthlə kontrast.

`prefers-reduced-motion` aktiv olduqda bütün dekorativ animasiyalar dayanır.

## Deploy

`netlify.toml` və `public/_redirects` hazırdır (SPA marşrutlaşdırma).
Başqa hostinqdə bütün ünvanları `index.html`-ə yönləndirin.

## Diqqət — əvəz olunmalı məlumatlar

`src/data/people.js` faylındakı adlar **nümunədir** («Ad Soyad»).
Rəhbərlik, idmançı, məşqçi və hakim siyahılarını rəsmi məlumatlarla əvəz edin.
Həmçinin `src/data/site.js` faylındakı telefon, e-poçt, ünvan və sosial şəbəkə
linkləri şərtidir.
