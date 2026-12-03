import { ArrowUpRight } from 'lucide-react'
import { LABELS } from '../data/services'
import { useInView } from '../motion/useInView'
import { t } from '../i18n/t'

const COPY = {
  label: { hu: 'Szemléltetés', en: 'Illustration' },
  open: { hu: 'Megnyitom a demót', en: 'Open the demo' },
}

/* A live demo's flow replayed as a strip of steps, a dot travelling the
   rail and lighting each step in turn, then a stamp (2026-12-03, the
   szemléltetés exception in DESIGN.md). CSS keyframes only (.sc-* in
   index.css); waits until it scrolls into view; under reduced motion every
   step simply shows lit and the dot stays home. */
export default function DemoScene({ scene, locale }) {
  const [ref, visible] = useInView(0.3)
  return (
    <figure ref={ref} data-sc={visible ? 'run' : 'wait'} className="relative mb-6 card-invert border border-divider rounded-4xl shadow-e2 p-5 sm:p-7 overflow-hidden">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {t(COPY.label, locale)} · {t(scene.from, locale)}
        </span>
        <a
          href={scene.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary-dark hover:text-ink transition-colors duration-200"
        >
          {t(COPY.open, locale)}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </figcaption>
      <ol className="sc-track relative mt-6 grid gap-3 sm:grid-cols-4">
        <span className="sc-rail" aria-hidden="true" />
        <span className="sc-dot" aria-hidden="true" />
        {scene.steps.map((s, k) => (
          <li key={k} className="sc-step relative rounded-2xl border border-divider px-4 py-3.5" style={{ '--k': k }}>
            <span className="block font-mono text-[11px] text-muted">{t(s.when, locale)}</span>
            <span className="block font-display font-bold text-ink mt-1">{t(s.title, locale)}</span>
            <span className="block text-[13px] leading-snug text-muted mt-1">{t(s.sub, locale)}</span>
            {s.money && <span className="block font-display font-semibold text-warm mt-1.5">{t(LABELS.flat(s.money), locale)}</span>}
          </li>
        ))}
      </ol>
      <span className="sc-stamp" aria-hidden="true">{t(scene.stamp, locale)}</span>
    </figure>
  )
}
