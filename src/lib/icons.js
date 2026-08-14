/**
 * Ad → ikon reyestri.
 * Məzmun faylları yalnız ikonun adını saxlayır (JSON-a və gələcək API-yə uyğun),
 * komponentə çevrilmə burada baş verir.
 */
import {
  Activity,
  BadgeCheck,
  Circle,
  Dices,
  Dumbbell,
  Flag,
  Flame,
  Globe,
  GraduationCap,
  Handshake,
  Image,
  Medal,
  Newspaper,
  ScrollText,
  Shield,
  Swords,
  Target,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'

export const ICONS = {
  Activity,
  BadgeCheck,
  Circle,
  Dices,
  Dumbbell,
  Flag,
  Flame,
  Globe,
  GraduationCap,
  Handshake,
  Image,
  Medal,
  Newspaper,
  ScrollText,
  Shield,
  Swords,
  Target,
  Trophy,
  Users,
  Zap,
}

/** Ad tapılmasa `fallback` qaytarılır. */
export function icon(name, fallback = Trophy) {
  return ICONS[name] ?? fallback
}
