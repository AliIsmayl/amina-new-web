/**
 * Data qatı — komponentlərlə mənbə arasındakı yeganə sərhəd.
 *
 * İNDİ:    statik məzmun (src/data/*.js) — sayt dərhal işləyir, yüklənmə gözləmir.
 * SONRA:   `.env` faylına `VITE_API_URL=https://...` yazmaq kifayətdir —
 *          bütün siyahılar avtomatik backend-dən gəlir, komponentlər dəyişmir.
 *
 * Yeni resurs əlavə edərkən: `resources` obyektinə bir sətir yazın.
 */

import { about, duties, history } from './about'
import { awards, eventLevels, events } from './events'
import { athletes, coaches, committee, leadership, referees } from './people'
import { contact, gallery, news } from './news'
import { footer, hero, nationalBanner, nav, partners, site } from './site'
import { sports } from './sports'

export { site, nav, footer, hero, nationalBanner, partners }
export { about, duties, history }
export { sports, events, eventLevels, awards }
export { leadership, committee, athletes, coaches, referees }
export { news, gallery, contact }

const API = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || ''

/**
 * Resurs xəritəsi: açar → { static: siyahı, endpoint: backend yolu }.
 * `endpoint` mövcud saytın API adlarına uyğun saxlanılıb ki, köhnə backend
 * yenidən qaldırılanda dəyişiklik tələb olunmasın.
 */
const resources = {
  sports: { static: sports.items, endpoint: '/idmanNovleri' },
  events: { static: events.items, endpoint: '/yaris' },
  news: { static: news.items, endpoint: '/xeberler' },
  athletes: { static: athletes.members, endpoint: '/idmanci' },
  coaches: { static: coaches.members, endpoint: '/mesqci' },
  referees: { static: referees.members, endpoint: '/hakim' },
  leadership: { static: leadership.members, endpoint: '/rehberlik' },
  committee: { static: committee.members, endpoint: '/komitet' },
  photos: { static: gallery.photos, endpoint: '/foto' },
  videos: { static: gallery.videos, endpoint: '/video' },
  medals: { static: awards.highlights, endpoint: '/medal' },
}

/** API açıqdırsa `fetch`, deyilsə statik siyahı. */
export async function fetchResource(key) {
  const res = resources[key]
  if (!res) throw new Error(`Naməlum resurs: ${key}`)
  if (!API) return res.static

  const response = await fetch(`${API}${res.endpoint}`)
  if (!response.ok) throw new Error(`${res.endpoint} → ${response.status}`)
  const data = await response.json()
  return Array.isArray(data) ? data : (data?.items ?? res.static)
}

/** API açıq deyilsə komponent ilk render-də hazır dəyəri alır — yüklənmə görünmür. */
export function initialResource(key) {
  return API ? null : (resources[key]?.static ?? null)
}

export const isApiEnabled = Boolean(API)

/** Əlaqə formasının göndərilməsi. API yoxdursa uğurlu cavab simulyasiya olunur. */
export async function submitContactForm(payload) {
  if (!API) {
    await new Promise((r) => setTimeout(r, 700))
    return { ok: true, simulated: true }
  }
  const response = await fetch(`${API}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) throw new Error(`Göndərilmədi (${response.status})`)
  return { ok: true }
}
