import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { t } from '../i18n/t'
import { PROJECTS_FULL } from '../data/projects'

/* Plan, then the thing running (2026-12-01, Máté: "rethink that foglalás
   shit" — the bookable widget made the hero a toy form). DESIGN.md's own
   argument, acted out once: a site's blueprint draws itself in indigo on the
   grid with mono notes, then the real screenshot of a live demo wipes in over
   it and "Élesben" stamps. The dots rebuild it as another real demo; nothing
   advances on its own (PRODUCT.md rule 5: sequence, not decoration). On a
   phone it waits until it is on screen. Reduced motion shows the finished
   screenshot. CSS in index.css (.hb-*). */

// Three demos with the most different looks, picked by URL so a reorder in projects.js cannot swap them.
const PICKS = ['demo-idopontfoglalo', 'demo-napi-menu', 'demo-szerviz']
const DEMOS = PICKS.map((id) => PROJECTS_FULL.find((p) => p.live?.includes(id))).filter(Boolean)

const COPY = {
  label: { hu: 'Tervből élő oldal', en: 'From plan to live site' },
  notes: [
    { hu: 'Cím, amit keresnek', en: 'The headline people search for' },
    { hu: 'Foglalás / rendelés gomb', en: 'Booking / order button' },
    { hu: 'Valódi fotók', en: 'Real photos' },
    { hu: 'Ár, nyitvatartás', en: 'Prices, opening hours' },
  ],
  stamp: { hu: 'Élesben', en: 'Live' },
  open: { hu: 'Megnézem élőben', en: 'See it live' },
  pick: { hu: 'Másik bemutató', en: 'Another demo' },
}

const short = (title, locale) => t(title, locale).split(':')[0]

export default function HeroBuild({ locale }) {
  const [i, setI] = useState(0)
  const ref = useRef(null)

  // Same hold as the scenes on the client sites: off screen on load (a phone), wait until seen.
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const r = el.getBoundingClientRect()
    if (r.top < innerHeight * 0.8 && r.bottom > 0) return
    el.dataset.hb = 'wait'
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      delete el.dataset.hb
      io.disconnect()
    }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const demo = DEMOS[i]
  if (!demo) return null
  const shot = demo.gallery[0]
  const host = demo.live.replace('https://', '')

  return (
    <figure ref={ref} className="w-full">
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-deep shadow-e4">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[11px] text-ink/60">{host}</span>
        </div>

        {/* key restarts every CSS animation when another demo is picked. */}
        <div key={i} className="hb-stage relative aspect-[16/10]" aria-hidden="true">
          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.2">
            <g className="hb-lines text-primary-light">
              <path pathLength="1" d="M16 16H304" />
              <path pathLength="1" d="M16 16h40v8H16z" />
              <path pathLength="1" d="M230 14h74v12h-74z" />
              <path pathLength="1" d="M16 48h150M16 62h120" />
              <path pathLength="1" d="M16 84h96" />
              <path pathLength="1" d="M16 104h70a9 9 0 0 1 0 18H16a9 9 0 0 1 0-18z" />
              <path pathLength="1" d="M190 44h114v86H190zM190 44l114 86M304 44L190 130" />
              <path pathLength="1" d="M16 150h88v34H16zM116 150h88v34h-88zM216 150h88v34h-88z" />
            </g>
          </svg>
          {COPY.notes.map((n, k) => (
            <span key={n.en} className={`hb-note hb-note-${k} absolute rounded-md border border-primary-light/40 bg-deep/90 px-2 py-1 font-mono text-[10px] text-primary-light`} style={{ '--k': k }}>
              {t(n, locale)}
            </span>
          ))}
          <img
            src={shot.src}
            alt=""
            width={shot.width}
            height={shot.height}
            decoding="async"
            className="hb-shot absolute inset-0 h-full w-full object-cover object-top"
          />
          <span className="hb-stamp absolute right-3 top-3 rounded-lg border-2 border-primary-light bg-deep px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary-light">
            {t(COPY.stamp, locale)}
          </span>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-3">
        <span className="min-w-0">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">{t(COPY.label, locale)}</span>
          <a href={demo.live} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink underline underline-offset-4 hover:no-underline">
            {short(demo.title, locale)}: {t(COPY.open, locale)}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </span>
        <span className="flex shrink-0 gap-1" role="group" aria-label={t(COPY.pick, locale)}>
          {DEMOS.map((d, k) => (
            <button
              key={d.live}
              type="button"
              aria-pressed={k === i}
              aria-label={short(d.title, locale)}
              onClick={() => setI(k)}
              className="grid h-11 w-8 place-items-center"
            >
              <span className={`block h-2.5 rounded-full transition-all duration-300 ${k === i ? 'w-6 bg-primary-light' : 'w-2.5 bg-white/30'}`} />
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  )
}
