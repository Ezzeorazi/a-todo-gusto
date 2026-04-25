import { motion } from 'framer-motion'

const variants = {
  left:   { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
  right:  { hidden: { opacity: 0, x:  80 }, visible: { opacity: 1, x: 0 } },
  up:     { hidden: { opacity: 0, y:  60 }, visible: { opacity: 1, y: 0 } },
  down:   { hidden: { opacity: 0, y: -40 }, visible: { opacity: 1, y: 0 } },
  fade:   { hidden: { opacity: 0         }, visible: { opacity: 1       } },
}

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className = '',
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants[direction]}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
