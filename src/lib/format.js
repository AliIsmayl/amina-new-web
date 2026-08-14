/** Tarix formatlama və təqvim köməkçiləri (Azərbaycan dilində). */

export const MONTHS = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'İyun',
  'İyul',
  'Avqust',
  'Sentyabr',
  'Oktyabr',
  'Noyabr',
  'Dekabr',
]

export const MONTHS_SHORT = [
  'Yan',
  'Fev',
  'Mar',
  'Apr',
  'May',
  'İyn',
  'İyl',
  'Avq',
  'Sen',
  'Okt',
  'Noy',
  'Dek',
]

export function toDate(value) {
  return value instanceof Date ? value : new Date(`${value}T00:00:00`)
}

/** «5 Dekabr 2026» */
export function formatDate(value) {
  const d = toDate(value)
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/** «22–23 Avqust 2026» — eyni ay olduqda gün aralığı birləşdirilir. */
export function formatRange(start, end) {
  const a = toDate(start)
  const b = end ? toDate(end) : a
  if (a.getTime() === b.getTime()) return formatDate(a)
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) {
    return `${a.getDate()}–${b.getDate()} ${MONTHS[a.getMonth()]} ${a.getFullYear()}`
  }
  return `${a.getDate()} ${MONTHS_SHORT[a.getMonth()]} – ${b.getDate()} ${MONTHS_SHORT[b.getMonth()]} ${b.getFullYear()}`
}

/**
 * Tədbir bitibsə keçmiş sayılır (bitmə günü daxil).
 * `now` Date deyilsə cari an götürülür — funksiya birbaşa `.filter()`-ə
 * ötürüləndə ikinci arqument indeks olur, bu yoxlama onu zərərsizləşdirir.
 */
export function isUpcoming(event, now) {
  const at = now instanceof Date ? now : new Date()
  const end = toDate(event.end || event.start)
  end.setHours(23, 59, 59, 999)
  return end.getTime() >= at.getTime()
}

/** Ən yaxın gələcək tədbir, yoxdursa ən son keçmiş tədbir. */
export function nextEvent(items = [], now = new Date()) {
  const upcoming = items
    .filter((e) => isUpcoming(e, now))
    .sort((a, b) => toDate(a.start) - toDate(b.start))
  if (upcoming.length) return upcoming[0]
  return [...items].sort((a, b) => toDate(b.start) - toDate(a.start))[0] ?? null
}

export function sortByDate(items = [], direction = 'asc') {
  const sign = direction === 'asc' ? 1 : -1
  return [...items].sort((a, b) => sign * (toDate(a.start ?? a.date) - toDate(b.start ?? b.date)))
}

/** Geri sayım üçün qalan vaxt. */
export function timeLeft(target, now = new Date()) {
  const diff = toDate(target).getTime() - now.getTime()
  if (diff <= 0) return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  const seconds = Math.floor(diff / 1000)
  return {
    done: false,
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  }
}
