import { describe, it, expect } from 'vitest'
import { ADDONS, CALC_SERVICES, addonsFor, estimate } from './calculator'
import { ALL_SERVICES } from './services'
import { untranslatedIn } from '../i18n/t'

describe('price calculator', () => {
  it('never quotes below the catalogue floor', () => {
    for (const s of CALC_SERVICES) {
      expect(estimate(s.id), s.id).toBeGreaterThanOrEqual(s.priceHuf)
      const all = addonsFor(s.id).map((a) => a.id)
      expect(estimate(s.id, all), s.id).toBeGreaterThanOrEqual(estimate(s.id))
    }
  })

  it('adds percentages to the base, not to each other, and rounds up to 10 000', () => {
    // idopontfoglalo 290 000: +30% english = 87 000, +25% rush = 72 500 -> 449 500 -> 450 000
    expect(estimate('idopontfoglalo', ['english', 'rush'])).toBe(450000)
    // bemutatkozo 240 000 + copy 60 000 = 300 000
    expect(estimate('bemutatkozo', ['copy'])).toBe(300000)
  })

  it('ignores an add-on that does not apply to the chosen service', () => {
    expect(estimate('napi-menu', ['staff'])).toBe(estimate('napi-menu'))
  })

  it('only offers one-off builds, and knows every add-on target', () => {
    expect(CALC_SERVICES.every((s) => (s.priceUnit ?? 'from') === 'from')).toBe(true)
    const ids = new Set(ALL_SERVICES.map((s) => s.id))
    for (const a of ADDONS) for (const id of a.appliesTo) expect(ids.has(id), `${a.id} -> ${id}`).toBe(true)
    expect(untranslatedIn(ADDONS)).toEqual([])
    expect(estimate('nincs-ilyen')).toBeNull()
  })
})

describe('kinds that replace each other', () => {
  it('treats the daily menu and ordering as one kind, ordering being the bigger one', async () => {
    const { SITE_KINDS, MENU_KINDS } = await import('./calculator')
    const ids = new Set(CALC_SERVICES.map((s) => s.id))
    for (const id of [...SITE_KINDS, ...MENU_KINDS]) expect(ids.has(id), id).toBe(true)
    expect(MENU_KINDS).toEqual(['napi-menu', 'rendeles'])
    // Both start from the custom-system floor since 2026-12-03; the quote sets them apart.
    expect(estimate('napi-menu')).toBeLessThanOrEqual(estimate('rendeles'))
  })
})

describe('breakdown and upkeep', () => {
  it('lists every charged line and totals them, rounded up', async () => {
    const { breakdown } = await import('./calculator')
    const b = breakdown('bemutatkozo', ['english', 'seo'])
    // 240 000 + 72 000 english + 50 000 seo = 362 000 -> 370 000
    expect(b.lines.map((l) => l.id)).toEqual(['bemutatkozo', 'english', 'seo'])
    expect(b.lines.reduce((a, l) => a + l.huf, 0)).toBe(362000)
    expect(b.total).toBe(370000)
    expect(untranslatedIn(b.lines.map((l) => l.label))).toEqual([])
  })

  it('offers the three monthly plans as upkeep, and only those', async () => {
    const { UPKEEP } = await import('./calculator')
    expect(UPKEEP.map((s) => s.id)).toEqual(['uzemeltetes-alap', 'uzemeltetes', 'uzemeltetes-plusz'])
  })
})

describe('combined services', () => {
  it('sums the services, charges a flat extra once and a percentage on what it covers', async () => {
    const { breakdown } = await import('./calculator')
    // bemutatkozo 240 000 + idopontfoglalo 290 000 + napi-menu 149 000 = 679 000
    // copy flat 60 000 once (site only); english 30% of all three = 203 700, capped at 90 000
    const b = breakdown(['bemutatkozo', 'idopontfoglalo', 'napi-menu'], ['copy', 'english'])
    expect(b.lines.reduce((a, l) => a + l.huf, 0)).toBe(679000 + 60000 + 90000)
    expect(b.total).toBe(830000)
    expect(breakdown(['bemutatkozo', 'nincs-ilyen'])).toBeNull()
  })
})

describe('running costs and payment', () => {
  it('splits the price into two parts that add up exactly', async () => {
    const { paymentSplit } = await import('./calculator')
    for (const huf of [336000, 552000, 1008000, 1450000]) {
      const [a, b] = paymentSplit(huf)
      expect(a + b).toBe(huf)
      expect(Math.abs(a - b)).toBeLessThanOrEqual(2000)
    }
  })

  it('offers the booking and ordering extras only where they belong', async () => {
    const { addonsFor } = await import('./calculator')
    const ids = (x) => addonsFor(x).map((a) => a.id)
    expect(ids('idopontfoglalo')).toEqual(expect.arrayContaining(['staff', 'legal']))
    // The booking plan runs the review request; selling it as an extra too charged twice.
    expect(ids('idopontfoglalo')).not.toContain('review')
    expect(ids('rendeles')).toEqual(expect.arrayContaining(['delivery', 'legal']))
    expect(ids('bemutatkozo')).not.toContain('staff')
    expect(ids('napi-menu')).toEqual(expect.arrayContaining(['allergens', 'qr']))
    expect(ids('napi-menu')).not.toContain('delivery')
    expect(ids('rendeles')).toContain('delivery')
    expect(ids('bemutatkozo')).toContain('migration')
  })
})

describe('costs after the one-off price', () => {
  it('pays in full: two halves, no plan, first year = the build', async () => {
    const { costs } = await import('./calculator')
    const c = costs({ oneOffHuf: 290000, hasBooking: true })
    expect(c.parts).toEqual([145000, 145000])
    expect(c.monthlyHuf).toBe(0)
    expect(c.firstYear).toBe(290000)
  })

  it('splits the booking site: 149 000 start, booking plan locked for 12 months', async () => {
    const { costs } = await import('./calculator')
    const c = costs({ oneOffHuf: 290000, hasBooking: true, split: true, upkeepId: null })
    expect(c.oneOff).toBe(149000)
    expect(c.plan.id).toBe('uzemeltetes')
    expect(c.monthlyHuf).toBe(14900)
    expect(c.minMonths).toBe(12)
    expect(c.firstYear).toBe(149000 + 12 * 14900)
    // Extras stay on the start: 290 000 + 60 000 staff → 350 000 → 209 000 start.
    expect(costs({ oneOffHuf: 350000, hasBooking: true, split: true }).oneOff).toBe(209000)
  })

  it('ignores the split without a booking site, and adds the assistant monthly', async () => {
    const { costs } = await import('./calculator')
    const c = costs({ oneOffHuf: 240000, hasBooking: false, split: true, upkeepId: 'uzemeltetes-alap', assistant: true })
    expect(c.splitOn).toBe(false)
    expect(c.oneOff).toBe(240000)
    expect(c.monthlyHuf).toBe(9900 + 19900)
    expect(c.firstYear).toBe(240000 + 12 * (9900 + 19900))
  })
})
