import { useEffect, useRef } from 'react'
import { PhoneMissed, CalendarCheck } from 'lucide-react'
import { t } from '../i18n/t'

/* The headline acted out once (2026-12-01, Máté: animations like blackcube.hu).
   Three missed calls stack up and get crossed out, then an online booking
   lands and the "telefon nélkül" stamp sets. It plays once on load (about
   5 s), never loops, and stops on its final frame: PRODUCT.md rule 5 allows
   motion that tells a sequence, not decoration that keeps going. Pure CSS
   (.hc-* in index.css), so it costs no JS and renders the same prerendered.
   Under reduced motion the final frame is simply there.

   The times and names are illustrative, like the booking widget under it. */
const CALLS = ['08:12', '09:47', '11:05']

const COPY = {
  missed: { hu: 'Nem fogadott hívás', en: 'Missed call' },
  booked: { hu: 'Új foglalás · Svédmasszázs, kedd 10:30', en: 'New booking · Swedish massage, Tue 10:30' },
  who: { hu: 'Kovács Anna, online', en: 'Anna K., online' },
  stamp: { hu: 'Telefon nélkül', en: 'No phone call' },
}

export default function HeroCalls({ locale }) {
  /* On a phone the stack sits below the buttons, so it would finish before
     anyone scrolled to it. Hold it until it is on screen. Server markup has no
     data-hc, so without JS it simply plays (or shows the final frame). */
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const r = el.getBoundingClientRect()
    if (r.top < innerHeight * 0.8 && r.bottom > 0) return
    el.dataset.hc = 'wait'
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      delete el.dataset.hc
      io.disconnect()
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="relative mb-4 grid gap-2">
      {CALLS.map((time, i) => (
        <div
          key={time}
          className="hc-call flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-deep/80 px-4 py-2.5 text-[13px]"
          style={{ '--i': i }}
        >
          <span className="flex items-center gap-2 text-ink/85">
            <PhoneMissed className="h-4 w-4 text-[#f87171]" />
            {t(COPY.missed, locale)}
          </span>
          <span className="font-mono text-[11px] text-ink/60">{time}</span>
        </div>
      ))}
      <div className="hc-booked flex items-center gap-3 rounded-2xl border border-primary-light/40 bg-primary/25 px-4 py-3 text-[13px]">
        <CalendarCheck className="h-5 w-5 shrink-0 text-primary-light" />
        <span>
          <span className="block font-semibold text-ink">{t(COPY.booked, locale)}</span>
          <span className="block text-ink/70">{t(COPY.who, locale)}</span>
        </span>
      </div>
      <span className="hc-stamp absolute -right-2 top-1 rounded-lg border-2 border-primary-light bg-deep px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary-light">
        {t(COPY.stamp, locale)}
      </span>
    </div>
  )
}
