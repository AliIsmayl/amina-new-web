import { motion, useReducedMotion } from 'framer-motion'

/**
 * Görünəndə yumşaq şəkildə açılan sarğı.
 * `data-revealed` atributu toxunma cihazlarında CSS foto filtrlərini işə salır.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  y = 26,
  x = 0,
  once = true,
  className = '',
  ...rest
}) {
  const reduced = useReducedMotion()
  const MotionTag = motion[Tag] ?? motion.div

  if (reduced) {
    return (
      <MotionTag className={className} data-revealed="true" {...rest}>
        {children}
      </MotionTag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount: 0.2, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={(_, el) => el?.target?.setAttribute?.('data-revealed', 'true')}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

/** Uşaqları ardıcıl açan konteyner. */
export function RevealGroup({ children, className = '', stagger = 0.08, ...rest }) {
  const reduced = useReducedMotion()
  if (reduced) {
    return (
      <div className={className} data-revealed="true" {...rest}>
        {children}
      </div>
    )
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export const revealItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}
