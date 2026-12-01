import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, RotateCcw } from 'lucide-react'
import { t } from '../i18n/t'

/* A booking you can make in the hero (2026-12-01, Máté: "the hero looks
   empty"). It replaces the phone frame, which showed a screenshot and only
   went live on a wide screen. This one works at every width, so a visitor on
   a phone, which is most of them, can try the thing the headline sells before
   scrolling.

   Nothing is sent or stored, and the panel says so. The three trades are ones
   with a live demo, which the confirmation links to.

   Days are weekday names, not dates: the page is prerendered at build time,
   and a date computed there would disagree with the visitor's calendar (and
   with React on hydration). Which slots are taken is a fixed pattern for the
   same reason. */

const TRADES = [
  {
    id: 'fodraszat',
    name: { hu: 'Fodrászat', en: 'Hair salon' },
    demo: 'https://demo-idopontfoglalo.vercel.app',
    services: [
      { name: { hu: 'Női hajvágás', en: 'Women’s haircut' }, minutes: 60 },
      { name: { hu: 'Férfi hajvágás', en: 'Men’s haircut' }, minutes: 30 },
      { name: { hu: 'Festés', en: 'Colouring' }, minutes: 120 },
    ],
  },
  {
    id: 'autoszerviz',
    name: { hu: 'Autószerviz', en: 'Car service' },
    demo: 'https://demo-szerviz.vercel.app',
    services: [
      { name: { hu: 'Olajcsere', en: 'Oil change' }, minutes: 45 },
      { name: { hu: 'Fékellenőrzés', en: 'Brake check' }, minutes: 30 },
      { name: { hu: 'Vizsgára felkészítés', en: 'MOT preparation' }, minutes: 90 },
    ],
  },
  {
    id: 'masszazs',
    name: { hu: 'Masszázs', en: 'Massage' },
    demo: 'https://demo-masszazs.vercel.app',
    services: [
      { name: { hu: 'Svédmasszázs', en: 'Swedish massage' }, minutes: 60 },
      { name: { hu: 'Hátmasszázs', en: 'Back massage' }, minutes: 30 },
      { name: { hu: 'Talpmasszázs', en: 'Foot massage' }, minutes: 45 },
    ],
  },
]

const DAYS = [
  { short: { hu: 'H', en: 'Mon' }, long: { hu: 'hétfő', en: 'Monday' } },
  { short: { hu: 'K', en: 'Tue' }, long: { hu: 'kedd', en: 'Tuesday' } },
  { short: { hu: 'Sze', en: 'Wed' }, long: { hu: 'szerda', en: 'Wednesday' } },
  { short: { hu: 'Cs', en: 'Thu' }, long: { hu: 'csütörtök', en: 'Thursday' } },
  { short: { hu: 'P', en: 'Fri' }, long: { hu: 'péntek', en: 'Friday' } },
]

const TIMES = ['08:00', '09:00', '10:30', '12:00', '13:30', '15:00', '16:30']

// ponytail: fixed pattern, about one slot in three taken; looks booked without randomness
const taken = (trade, day, slot) => (trade * 5 + day * 3 + slot * 2) % 3 === 0

const COPY = {
  heading: { hu: 'Próbálj ki egy foglalást', en: 'Try making a booking' },
  note: { hu: 'Bemutató: semmi nem kerül elküldésre.', en: 'A demo: nothing is sent anywhere.' },
  trade: { hu: 'Szakma', en: 'Trade' },
  service: { hu: 'Szolgáltatás', en: 'Service' },
  day: { hu: 'Nap, jövő hét', en: 'Day, next week' },
  time: { hu: 'Időpont', en: 'Time' },
  takenLabel: { hu: 'foglalt', en: 'taken' },
  minutes: { hu: 'perc', en: 'min' },
  book: { hu: 'Lefoglalom', en: 'Book it' },
  pick: { hu: 'Válassz napot és időpontot', en: 'Pick a day and a time' },
  done: { hu: 'Foglalás rögzítve', en: 'Booking confirmed' },
  doneNote: {
    hu: 'Az ügyfeled ennyi idő alatt foglal, és te egy telefont sem vettél fel közben.',
    en: 'That is how long it takes your customer to book, and you did not answer a single call.',
  },
  build: { hu: 'Ilyet kérek a vállalkozásomnak', en: 'I want one for my business' },
  fullDemo: { hu: 'A teljes bemutató', en: 'The full demo' },
  again: { hu: 'Újra', en: 'Again' },
}

function Pill({ active, disabled, struck, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`min-h-10 rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-ink/40 ${struck ? 'line-through' : ''} ${
        active ? 'border-primary-light bg-primary text-white' : 'border-white/20 text-ink/85 hover:border-white/45'
      } ${className}`}
    >
      {children}
    </button>
  )
}

function Group({ id, label, children }) {
  return (
    <div role="group" aria-labelledby={id} className="mt-4">
      <p id={id} className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  )
}

export default function BookingDemo({ locale }) {
  const [trade, setTrade] = useState(0)
  const [service, setService] = useState(0)
  const [day, setDay] = useState(null)
  const [time, setTime] = useState(null)
  const [done, setDone] = useState(false)
  const doneRef = useRef(null)
  const startRef = useRef(null)
  const resetting = useRef(false)

  const tr = TRADES[trade]

  /* Focus follows the panel swap, so a keyboard or screen-reader user lands
     on the confirmation and, after "Újra", back on the form's heading. */
  useEffect(() => {
    if (done) doneRef.current?.focus()
    else if (resetting.current) {
      resetting.current = false
      startRef.current?.focus()
    }
  }, [done])

  const chooseTrade = (i) => {
    setTrade(i)
    setService(0)
    setTime(null)
  }
  const chooseDay = (i) => {
    setDay(i)
    setTime(null)
  }
  const reset = () => {
    resetting.current = true
    setDone(false)
    setDay(null)
    setTime(null)
  }

  return (
    <div className="w-full rounded-3xl border border-white/15 bg-deep p-5 shadow-e4 sm:p-6">
      {done ? (
        <div aria-live="polite">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-white">
              <Check className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 ref={doneRef} tabIndex={-1} className="font-display text-xl font-semibold text-ink outline-none">
              {t(COPY.done, locale)}
            </h2>
          </div>
          <p className="mt-4 text-[15px] font-medium text-ink">
            {t(tr.services[service].name, locale)} · {t(DAYS[day].long, locale)} {TIMES[time]}
          </p>
          <p className="mt-1 text-sm text-ink/75">
            {t(tr.name, locale)}, {tr.services[service].minutes} {t(COPY.minutes, locale)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">{t(COPY.doneNote, locale)}</p>
          <a
            href="#kapcsolat"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-white shadow-e3 transition-colors hover:bg-primary-dark"
          >
            {t(COPY.build, locale)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="mt-3 flex items-center justify-between gap-3">
            <a
              href={tr.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium text-ink/80 underline underline-offset-4 hover:text-ink"
            >
              {t(COPY.fullDemo, locale)}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium text-ink/80 hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t(COPY.again, locale)}
            </button>
          </div>
        </div>
      ) : (
        <>
          <h2 ref={startRef} tabIndex={-1} className="font-display text-lg font-semibold text-ink outline-none">
            {t(COPY.heading, locale)}
          </h2>
          <p className="mt-1 text-[13px] text-ink/70">{t(COPY.note, locale)}</p>

          <Group id="bd-trade" label={t(COPY.trade, locale)}>
            {TRADES.map((x, i) => (
              <Pill key={x.id} active={i === trade} onClick={() => chooseTrade(i)}>
                {t(x.name, locale)}
              </Pill>
            ))}
          </Group>

          <Group id="bd-service" label={t(COPY.service, locale)}>
            {tr.services.map((s, i) => (
              <Pill key={s.name.en} active={i === service} onClick={() => setService(i)}>
                {t(s.name, locale)} <span className="opacity-70">· {s.minutes}′</span>
              </Pill>
            ))}
          </Group>

          <Group id="bd-day" label={t(COPY.day, locale)}>
            {DAYS.map((d, i) => (
              <Pill key={d.short.en} active={i === day} onClick={() => chooseDay(i)} className="min-w-12">
                <span aria-hidden="true">{t(d.short, locale)}</span>
                <span className="sr-only">{t(d.long, locale)}</span>
              </Pill>
            ))}
          </Group>

          {/* Always rendered, disabled until a day is picked: appearing on
              demand made the panel grow, and the centred hero moved with it. */}
          <Group id="bd-time" label={t(COPY.time, locale)}>
            {TIMES.map((tm, i) => {
              const off = day !== null && taken(trade, day, i)
              return (
                <Pill key={tm} active={i === time} disabled={day === null || off} struck={off} onClick={() => setTime(i)}>
                  {tm}
                  {off && <span className="sr-only"> {t(COPY.takenLabel, locale)}</span>}
                </Pill>
              )
            })}
          </Group>

          <button
            type="button"
            disabled={time === null}
            onClick={() => setDone(true)}
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-white shadow-e3 transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-ink/70 disabled:shadow-none"
          >
            {time === null ? t(COPY.pick, locale) : t(COPY.book, locale)}
            {time !== null && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </>
      )}
    </div>
  )
}
