import { useEffect, useRef } from 'react'
import { scrollInfo, useReducedMotion } from 'framer-motion'

// Use layout offsets so a card's own transform never shifts its scroll range.
export default function useSectionMotion(layoutKey) {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const targets = root.current.querySelectorAll('[data-reveal], [data-depth]')
    const cleanups = Array.from(targets, target => {
      if (target.hasAttribute('data-depth')) {
        // Keep the content level through the middle of the viewport.
        const stop = scrollInfo(({ y: { progress } }) => {
          const depth = Math.max(0, 1 - 3 * progress) - Math.max(0, 3 * progress - 2)
          target.style.setProperty('--depth', depth)
          target.style.setProperty('--travel', progress)
        }, { target, offset: ['start end', 'start 0.5', 'end 0.5', 'end start'] })
        return () => {
          stop()
          target.style.removeProperty('--depth')
          target.style.removeProperty('--travel')
        }
      }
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
  }, [reduced, layoutKey])

  return root
}
