import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function Motion() {
  const target = useRef(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const reduced = useReducedMotion()
  return (
    <div className="interlude" ref={target}>
      <motion.p style={{ x: reduced ? 0 : x }}>
        By <span>MERN</span> Technology build A full Flagen Web <span>Application</span>
      </motion.p>
    </div>
  )
}
