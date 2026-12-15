import { useEffect, useState } from 'react'

const REDUCED = '(prefers-reduced-motion: reduce)'

function useMediaQuery(query) {
  /* false on the first render everywhere, like the prerender (hydrateRoot
     needs the first client render to match it); the effect below reads the
     real value straight after mount. */
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = (e) => setMatches(e.matches)
    setMatches(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/* True when the visitor has asked the OS to reduce motion. Every motion
   primitive must consult this and degrade to a static or fade-only state. */
export function useReducedMotion() {
  return useMediaQuery(REDUCED)
}
