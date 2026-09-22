import { useEffect, useRef, useState } from 'react'

/**
 * Animated count-up that starts when the element scrolls into view.
 * Returns { ref, value } — render `value` as a number.
 */
export function useCountUp(target, { duration = 1800, start = 0 } = {}) {
  const ref = useRef(null)
  const started = useRef(false)
  const [value, setValue] = useState(start)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setValue(target)
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          const t0 = performance.now()
          const tick = (t) => {
            const p = Math.min((t - t0) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setValue(start + (target - start) * eased)
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          io.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target, duration, start])

  return { ref, value }
}
