import { useEffect, useRef, useState } from 'react'

/* Replaces the ten hand-rolled IntersectionObserver blocks that used to
   live in each section. Latches true on first intersection and disconnects.

   Starts visible everywhere, server and browser alike (2026-12-15, the switch
   to hydrateRoot): the prerendered HTML has every section visible, and a
   first render that disagreed with it was a hydration mismatch on every
   section. After mount, only an element that is still below the fold is
   hidden and then revealed on scroll, so the reveal animation still plays
   where the reader would see it, and nothing on the first screen blinks.
   Content can never be stranded at opacity-0 without an observer. */
export function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const el = ref.current
    if (!el) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    setVisible(false)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible]
}
