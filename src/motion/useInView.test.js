import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createElement } from 'react'
import { render, cleanup, act, renderHook } from '@testing-library/react'
import { useInView } from './useInView'

let triggerIntersect
let latest

/* The hook only observes once its ref is attached to a real element, so the
   probe component below is required — renderHook alone never attaches it and
   the observer would never be constructed. */
function Probe() {
  const [ref, visible] = useInView()
  latest = visible
  return createElement('div', { ref })
}

beforeEach(() => {
  triggerIntersect = null
  latest = undefined
  vi.stubGlobal('IntersectionObserver', class {
    constructor(cb) { triggerIntersect = cb }
    observe() {}
    disconnect() {}
    unobserve() {}
  })
})

afterEach(cleanup)

/* jsdom lays nothing out, so every rect is at the top of the page. */
const placeAt = (top) =>
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top })

afterEach(() => vi.restoreAllMocks())

describe('useInView', () => {
  it('hides after mount when the element is below the fold', () => {
    placeAt(window.innerHeight + 100)
    render(createElement(Probe))
    expect(latest).toBe(false)
  })

  it('stays visible when the element is already on screen (matches the prerender)', () => {
    placeAt(10)
    render(createElement(Probe))
    expect(latest).toBe(true)
  })

  it('latches visible once intersecting and never unlatches', () => {
    placeAt(window.innerHeight + 100)
    render(createElement(Probe))
    act(() => triggerIntersect([{ isIntersecting: true }]))
    expect(latest).toBe(true)
    act(() => triggerIntersect([{ isIntersecting: false }]))
    expect(latest).toBe(true)
  })

  it('starts visible when IntersectionObserver is unavailable', () => {
    const original = globalThis.IntersectionObserver
    delete globalThis.IntersectionObserver
    try {
      const { result } = renderHook(() => useInView(0.15))
      expect(result.current[1]).toBe(true)
    } finally {
      globalThis.IntersectionObserver = original
    }
  })
})
