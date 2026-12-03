import { describe, it, expect } from 'vitest'
import { SCENES } from './scenes'
import { SERVICE_GROUPS } from './services'
import { PROJECTS_FULL } from './projects'
import { untranslatedIn } from '../i18n/t'

/* The szemléltetés exception holds only while every scene replays a demo a
   stranger can open from this page: an animated flow with nothing live
   behind it is the fake product chrome DESIGN.md forbids. */
describe('szemléltetés scenes', () => {
  it('replay only live demos the portfolio lists, on doors that exist', () => {
    const live = PROJECTS_FULL.map((p) => p.live)
    const groups = SERVICE_GROUPS.map((g) => g.id)
    for (const [id, s] of Object.entries(SCENES)) {
      expect(groups, id).toContain(id)
      expect(live, id).toContain(s.demo)
    }
  })

  it('have four steps and every string in both languages', () => {
    for (const s of Object.values(SCENES)) expect(s.steps).toHaveLength(4)
    expect(untranslatedIn(SCENES)).toEqual([])
  })
})
