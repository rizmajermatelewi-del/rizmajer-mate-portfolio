import { describe, it, expect } from 'vitest'
import { SERVICE_GROUPS, ALL_SERVICES, priceLabel, TIER_FLOORS } from './services'
import { PROJECTS_FULL } from './projects'
import { t, untranslatedIn } from '../i18n/t'

describe('services catalogue', () => {
  it('has three doors (packages, monthly, custom) and every string in both languages', () => {
    expect(SERVICE_GROUPS.map((g) => g.id)).toEqual(['csomagok', 'havidijak', 'egyedi'])
    expect(untranslatedIn(SERVICE_GROUPS)).toEqual([])
  })

  it('gives every service a unique id, a price and 3-4 includes', () => {
    expect(new Set(ALL_SERVICES.map((s) => s.id)).size).toBe(ALL_SERVICES.length)
    for (const s of ALL_SERVICES) {
      expect(s.priceHuf, s.id).toBeGreaterThan(0)
      expect(s.includes.length, s.id).toBeGreaterThanOrEqual(3)
      expect(s.includes.length, s.id).toBeLessThanOrEqual(4)
      expect(t(priceLabel(s), 'hu')).toMatch(/Ft/)
    }
  })

  /* "Élő demó" is a claim a stranger can check in one click, so it may only
     point at a demo the portfolio itself lists. Since 2026-11-09 a new offer
     may carry one too: the demo is my own project, and the group note that
     explains "Új" says so. */
  it('links a demo only where the portfolio has that live demo', () => {
    const live = PROJECTS_FULL.map((p) => p.live)
    for (const s of ALL_SERVICES.filter((x) => x.demo)) expect(live, s.id).toContain(s.demo)
    expect(ALL_SERVICES.filter((s) => s.demo)).toHaveLength(12)
  })

  it('keeps the tier floors on the matching catalogue items', () => {
    const price = (id) => ALL_SERVICES.find((s) => s.id === id).priceHuf
    expect(price('bemutatkozo')).toBe(TIER_FLOORS.intro)
    expect(price('idopontfoglalo')).toBe(TIER_FLOORS.booking)
    expect(price('rendeles')).toBe(TIER_FLOORS.order)
    expect(price('szallasfoglalo')).toBe(TIER_FLOORS.order)
  })
})

describe('launch offer', () => {
  it('takes the stated percentage off the list price, rounded in the buyer\'s favour', async () => {
    const { saleHuf, LAUNCH_OFFER } = await import('./services')
    expect(LAUNCH_OFFER.percent).toBe(20)
    expect(saleHuf(240000)).toBe(192000)
    expect(saleHuf(890000)).toBe(712000)
    for (const huf of [45000, 150000, 350000, 1500000]) {
      expect(saleHuf(huf)).toBeLessThanOrEqual(huf * 0.8)
    }
  })

  /* A reference price has to be one the page really charged: the struck
     figure is always the published list price, never a separate number. */
  it('discounts one-off projects only, never monthly upkeep', async () => {
    const { isDiscounted, offerActive } = await import('./services')
    // Ended 2026-10-13: list prices stand alone everywhere.
    expect(offerActive()).toBe(false)
    for (const s of ALL_SERVICES) {
      expect(isDiscounted(s), s.id).toBe(offerActive() && (s.priceUnit ?? 'from') !== 'month')
    }
  })
})
