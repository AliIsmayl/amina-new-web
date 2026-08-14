import { motion, useScroll, useSpring } from 'framer-motion'

/** Səhifənin yuxarısında qızılı oxunma göstəricisi. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      className="from-gold-deep via-gold to-gold-soft fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r"
      aria-hidden="true"
    />
  )
}
