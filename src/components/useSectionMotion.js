import { useEffect, useRef } from 'react'
import { scrollInfo, useReducedMotion } from 'framer-motion'

// Use layout offsets so a card's own transform never shifts its scroll range.
export default function useSectionMotion() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const targets = root.current.querySelectorAll('[data-reveal]')
    const cleanups = Array.from(targets, target => {
      const delay = Number(target.dataset.reveal) || 0
      const stop = scrollInfo(({ y: { progress } }) => {
        const entry = Math.max(0, Math.min(1, (progress - delay) / 0.42))
        target.style.setProperty('--enter', (1 - entry) ** 2)
        target.style.setProperty('--pass', progress)
      }, { target, offset: ['start end', 'start start'] })
      return () => {
        stop()
        target.style.removeProperty('--enter')
        target.style.removeProperty('--pass')
      }
    })
    return () => cleanups.forEach(stop => stop())
  }, [reduced])

  return root
}
