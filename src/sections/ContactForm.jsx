import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, AlertCircle, CheckCircle2, Upload, Mail, MapPin, Clock, Phone } from 'lucide-react'
import Field from '../components/Field'
import { huValidity, clearValidity } from '../components/validity'
import { CONTACT_PHONE } from '../data/nav'
import { useInView } from '../motion/useInView'
import { useLocale } from '../i18n/useLocale'
import { t } from '../i18n/t'
import Hl from '../components/Hl'

/* The form's own copy. The `name` attributes below are deliberately NOT in
   here: they are Formspree's field keys, so renaming one would quietly change
   what arrives in his inbox rather than change what a visitor reads. */
const COPY = {
  kindLegend: { hu: 'Miben segíthetek?', en: 'What can I help with?' },
  kindProject: { hu: 'Projektről beszélnék', en: 'I want to talk about a project' },
  kindProjectNote: { hu: 'Weboldal, foglalás, rendelés vagy valami, ami ma kézzel megy.', en: 'A website, bookings, orders or something done by hand today.' },
  kindReview: { hu: 'Ingyenes weboldal-átvilágítást kérek', en: 'I want a free website review' },
  kindReviewNote: { hu: 'Két munkanapon belül leírom e-mailben, mi veszít ma vevőt neked. Kötelezettség nélkül.', en: 'Within two working days I e-mail you what is losing you customers today. No strings attached.' },
  fieldWebsite: { hu: 'A weboldalad címe (ha van)', en: 'Your website address (if you have one)' },
  optional: { hu: '(nem kötelező)', en: '(optional)' },
  reviewPlaceholder: { hu: 'Pl. fodrászat Dabason, a vendégek telefonon foglalnak', en: 'E.g. a hair salon in Dabas, customers book by phone' },
  consentError: { hu: 'Pipáld be a hozzájárulást, különben nem tudom elküldeni.', en: 'Please tick the consent box, otherwise I cannot send it.' },
  headingLead: { hu: 'Miben segíthetek', en: 'How can I help' },
  headingAccent: { hu: 'a vállalkozásodnak', en: 'your business' },
  intro: {
    hu: 'Nem kell kész tervvel érkezned. Elég, ha leírod, mi az, ami ma nehézkesen megy, a többit kitaláljuk. ==Akkor is válaszolok==, ha végül nem én leszek a jó választás.',
    en: 'You do not need to arrive with a finished plan. Just describe what is awkward today and we will work out the rest. ==I answer== even when I turn out not to be the right choice.',
  },
  callMe: { hu: 'Hívj fel', en: 'Call me' },
  emailMe: { hu: 'Írj emailt', en: 'Email me' },
  based: { hu: 'Székhely', en: 'Based in' },
  country: { hu: 'Inárcs, Pest vármegye', en: 'Inárcs, Pest County' },
  responseTime: { hu: 'Válaszidő', en: 'Response time' },
  within24: { hu: 'Egy munkanapon belül', en: 'Within one working day' },
  dataHeading: { hu: 'Adatkezelés', en: 'Your data' },
  dataBody: {
    /* Was: "…harmadik féllel nem osztom meg őket." Not true, and untrue in a
       way the file itself gives away forty lines down: the form posts to
       formspree.io, so a third party receives every submission before it
       reaches any inbox. A reassurance that the code contradicts is worse
       than no reassurance — it is the one claim on the page a reader could
       check and find false.

       What replaces it keeps the part that IS true (nothing is sold or used
       for marketing) and names the mechanism. /adatvedelem carries the fuller
       version, with a TODO on the parts that need a qualified eye. */
    hu: 'Az űrlapot a Formspree továbbítja az e-mail címemre. Kizárólag a megkeresésed kapcsán veszem fel veled a kapcsolatot. Nem adom el az adataidat és nem használom marketingre.',
    en: 'The form is delivered to my inbox by Formspree. I contact you only about your enquiry. I do not sell your details or use them for marketing.',
  },
  sendError: {
    hu: 'Hiba történt a küldés során. Próbáld újra, vagy írj emailt közvetlenül a',
    en: 'Something went wrong while sending. Try again, or email me directly at',
  },
  sendErrorTail: { hu: 'címre.', en: '.' },
  fieldName: { hu: 'Neved', en: 'Your name' },
  fieldEmail: { hu: 'E-mail vagy telefonszám', en: 'Email or phone number' },
  moreFields: { hu: 'Többet írnék: cégnév, fájl', en: 'I have more: company, a file' },
  fieldCompany: { hu: 'Cégnév', en: 'Company' },
  fieldMessage: { hu: 'Üzeneted', en: 'Your message' },
  messagePlaceholder: {
    hu: 'Meséld el röviden a projekted vagy az ötleted',
    en: 'Tell me briefly about your project or your idea',
  },
  attachLabel: {
    hu: 'Csatolj egy briefet vagy referenciát (opcionális)',
    en: 'Attach a brief or a reference (optional)',
  },
  consentLead: {
    hu: 'Hozzájárulok, hogy a megadott adataimat a megkeresésem megválaszolása céljából kezeld.',
    en: 'I consent to my details being used to answer my enquiry.',
  },
  /* The link text stays Hungarian in both languages: it points at
     /adatvedelem, which is a Hungarian-only legal page by decision. An English
     label would promise a document that does not exist. */
  privacyLink: { hu: 'Adatkezelési tájékoztató', en: 'Adatkezelési tájékoztató (in Hungarian)' },
  requiredNote: { hu: 'A *-gal jelölt mezők kötelezőek.', en: 'Fields marked * are required.' },
  sending: { hu: 'Küldés...', en: 'Sending…' },
  submit: { hu: 'Üzenet küldése', en: 'Send message' },
  thanksHeading: { hu: 'Köszönöm a megkeresésed', en: 'Thank you for getting in touch' },
  thanksBody: {
    hu: 'Hamarosan jelentkezem, hogy megbeszéljük a részleteket.',
    en: 'I will be in touch shortly to go through the details.',
  },
  closingQuestion: { hu: 'Fejlesztőt keresel?', en: 'Looking for a developer?' },
  closingLine: {
    hu: 'Építsünk valamit, ami tényleg dolgozik.',
    en: 'Let us build something that actually works.',
  },
  notAttached: { hu: 'Nem csatoltam:', en: 'Not attached:' },
}

/* Takes the file limit rather than restating it, so the hint and the rule it
   describes cannot drift apart. */
const DROP_HINT = (max) => ({
  hu: `Kattints vagy húzd ide a fájlokat, legfeljebb ${max} db, egyenként 8 MB. Kép, PDF vagy Word.`,
  en: `Click or drag files here, up to ${max}, 8 MB each. Images, PDF or Word.`,
})

/* These take a count, so they are functions returning a field rather than
   fields. Kept beside COPY so a rejection reason is as findable as everything
   else the visitor can be shown. */
const REASON = {
  wrongType: (n) => ({
    hu: `${n} fájl típusa nem támogatott (kép, PDF vagy Word megy)`,
    en: `${n} file(s) of an unsupported type. Images, PDF or Word only`,
  }),
  tooBig: (n) => ({
    hu: `${n} fájl nagyobb 8 MB-nál`,
    en: `${n} file(s) larger than 8 MB`,
  }),
  overflow: (n, max) => ({
    hu: `${n} fájl nem fért bele az ${max}-ös keretbe`,
    en: `${n} file(s) over the limit of ${max}`,
  }),
}

/* ----------------------------------------------------------------
   Contact Form
---------------------------------------------------------------- */
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqgvjbv'

const MAX_FILE_SIZE = 8 * 1024 * 1024 // 8MB per file
const MAX_FILES = 5

/* Mirrors the `accept` attribute on the file input, because that attribute
   only filters the picker dialog. The drop zone below hands
   `e.dataTransfer.files` straight to handleFiles, so dragging a file in
   bypassed `accept` entirely and only the size check applied — any file type
   at all could be attached and forwarded.

   Worth being honest about what this is: a client-side control, and the MIME
   type is the browser's guess from the extension. It is not a security
   boundary — Formspree and the mail client are. It stops the accidental and
   the casual, and it makes the form enforce the rule it already advertised. */
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]
const PREFILL = { hu: 'Érdekel:', en: 'Interested in:' }

const isAllowedType = (file) => file.type.startsWith('image/') || ALLOWED_TYPES.includes(file.type)

/* Where a review request came from, when the link says so: the Facebook
   button and the Google post carry utm_* (the standalone review page that
   used to read these was folded in here on 2026-12-16; its old URL now
   redirects to /#atvilagitas). Read on submit, not on mount: the page is
   prerendered, so there is no URL at build time. Empty for a plain visit. */
function utmSource() {
  const params = new URLSearchParams(window.location.search)
  return ['utm_source', 'utm_campaign', 'utm_content'].map((k) => params.get(k)).filter(Boolean).join(' / ')
}

export default function ContactForm() {
  const [sectionRef, visible] = useInView(0.1)
  const locale = useLocale()
  const [form, setForm] = useState({ name: '', email: '', company: '', website: '', message: '' })
  /* One form, two doors (critique, 2026-11-10): the free review used to be a
     second full form four sections up. Links to #atvilagitas land here with
     the review already picked. */
  const [kind, setKind] = useState('project')
  useEffect(() => {
    if (window.location.hash === '#atvilagitas') setKind('review')
    const onClick = (e) => {
      if (e.target.closest?.('a[href$="#atvilagitas"]')) setKind('review')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')
  const [dragging, setDragging] = useState(false)
  const [consent, setConsent] = useState(false)
  const [consentError, setConsentError] = useState(false)
  const [fileNotice, setFileNotice] = useState('')
  const honeypotRef = useRef(null)

  /* "Ajánlatot kérek erre" in the services catalogue says which offer the
     visitor came from. It only writes into an empty message, or replaces a
     line it wrote itself on an earlier click — never over what they typed. */
  useEffect(() => {
    function onPrefill(e) {
      const line = `${t(PREFILL, locale)} ${t(e.detail.name, locale)}`
      setForm((f) => {
        const text = f.message.trim()
        const own = text === '' || (!text.includes('\n') && Object.values(PREFILL).some((p) => text.startsWith(p)))
        return own ? { ...f, message: `${line}\n\n` } : f
      })
      requestAnimationFrame(() => document.getElementById('message')?.focus({ preventScroll: true }))
    }
    window.addEventListener('quote:prefill', onPrefill)
    return () => window.removeEventListener('quote:prefill', onPrefill)
  }, [locale])

  const handleSubmit = async (e) => {
    e.preventDefault()
    /* The button stays enabled (critique, 2026-11-10): a greyed-out button
       with no reason was the salon owner tapping "send" and nothing happening.
       Missing consent now says so, in Hungarian, next to the checkbox. */
    if (!consent) {
      setConsentError(true)
      document.getElementById('consent')?.focus()
      return
    }
    if (!form.name || !form.email || (kind === 'project' && !form.message)) return
    if (honeypotRef.current?.value) return // bot trap — silently drop
    setStatus('sending')
    try {
      const data = new FormData()
      if (kind === 'review') {
        // Same subject and type as the old standalone review form, so inbox
        // filters keep working. Unaccented: never shown to the visitor.
        data.append('_subject', `Ingyenes atvilagitas: ${form.website || 'nincs weboldala'}`)
        data.append('tipus', 'ingyenes-atvilagitas')
        data.append('website', form.website)
      }
      data.append('name', form.name)
      data.append(form.email.includes('@') ? 'email' : 'telefon', form.email)
      data.append('company', form.company)
      data.append('message', form.message)
      if (utmSource()) data.append('forras', utmSource())
      files.forEach((f) => data.append('attachments', f))

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  /* Rejections used to be silent: an oversized file, and now a disallowed one,
     was filtered out and nothing said so, while the chip list showed only what
     survived. Someone attaching a 20MB PDF watched it vanish and submitted
     believing it was on the message. The same went for the sixth file, which
     `.slice` dropped without a word. Say what was refused and why. */
  const handleFiles = (newFiles) => {
    const incoming = Array.from(newFiles)
    const tooBig = incoming.filter((f) => f.size > MAX_FILE_SIZE)
    const wrongType = incoming.filter((f) => f.size <= MAX_FILE_SIZE && !isAllowedType(f))
    const accepted = incoming.filter((f) => f.size <= MAX_FILE_SIZE && isAllowedType(f))

    let overflow = 0
    setFiles((prev) => {
      const merged = [...prev, ...accepted]
      overflow = Math.max(0, merged.length - MAX_FILES)
      return merged.slice(0, MAX_FILES)
    })

    const reasons = []
    if (wrongType.length) reasons.push(t(REASON.wrongType(wrongType.length), locale))
    if (tooBig.length) reasons.push(t(REASON.tooBig(tooBig.length), locale))
    if (overflow) reasons.push(t(REASON.overflow(overflow, MAX_FILES), locale))
    setFileNotice(reasons.length ? `${t(COPY.notAttached, locale)} ${reasons.join('; ')}.` : '')
  }

  return (
    <section id="kapcsolat" ref={sectionRef} className="overflow-hidden relative py-20 sm:py-28 px-6 sm:px-10 lg:px-16">
      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div
            className={`lg:col-span-5 transition-all duration-1000 ease-out ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* max-[380px]:text-3xl, not a smaller base size. "vállalkozásodnak"
                is sixteen characters and cannot break, so at text-4xl it
                measures 287px — wider than the 272px a 320px viewport leaves
                after the section padding, which made the whole document
                scroll sideways. Every other section heading keeps text-4xl at
                this width because no other one carries a word this long, and
                dropping the base step here would leave this heading visibly
                smaller than its neighbours on every ordinary phone. The
                arbitrary variant confines the change to below 380px, so 390,
                393 and 414 are untouched. */}
            <h2 className="font-display font-extrabold text-4xl max-[380px]:text-3xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              <span className="text-primary-dark">{t(COPY.headingLead, locale)}</span>{' '}
              <span className="font-semibold">{t(COPY.headingAccent, locale)}</span>?
            </h2>
            {/* The response-time promise is stated once, in the contact tile
                below. It used to run here, in that tile, and again under the
                submit button: the same sentence three times inside one
                viewport. */}
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
              <Hl text={t(COPY.intro, locale)} />
            </p>

            <div className="mt-10 space-y-4">
              {/* First tile on purpose: an SME owner deciding on a six-figure
                  job calls before they type. `tel:` so it dials from a phone,
                  where most of the traffic is. Hidden until the number exists. */}
              {CONTACT_PHONE && (
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="lift-on-hover flex items-center gap-4 group">
                  <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                    <Phone className="h-5 w-5 text-primary group-hover:text-white" />
                  </span>
                  <span>
                    <span className="block font-semibold text-[13px] text-muted">{t(COPY.callMe, locale)}</span>
                    <span className="font-display font-semibold text-ink text-lg">{CONTACT_PHONE}</span>
                  </span>
                </a>
              )}

              {/* min-w-0 and break-all fix a real horizontal scroll, not an
                  aesthetic. The address is one unbreakable 26-character
                  token: at text-lg it measures 255px, and a 320px viewport
                  leaves 208px once the icon and the section padding are
                  taken out. A flex child defaults to min-width: auto, so it
                  refused to shrink and pushed the whole document 23px wide —
                  the page scrolled sideways, in the section the site exists
                  to convert into. Measured on the built page at 320px, which
                  is where it appears; at 360px and above it never did. */}
              <a href="mailto:info@rizmajerdev.com" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Mail className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-[13px] text-muted">{t(COPY.emailMe, locale)}</span>
                  <span className="font-display font-semibold text-ink text-base sm:text-lg break-all">info@rizmajerdev.com</span>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-semibold text-[13px] text-muted">{t(COPY.based, locale)}</span>
                  <span className="font-display font-semibold text-ink text-lg">{t(COPY.country, locale)}</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-semibold text-[13px] text-muted">{t(COPY.responseTime, locale)}</span>
                  <span className="font-display font-semibold text-ink text-lg">{t(COPY.within24, locale)}</span>
                </span>
              </div>
            </div>

            <div className="mt-10 p-5 rounded-3xl bg-primary/5 border border-primary/15">
              <p className="font-semibold text-[13px] text-primary-dark mb-2">{t(COPY.dataHeading, locale)}</p>
              <p className="text-sm text-muted leading-relaxed">
                {t(COPY.dataBody, locale)}
              </p>
            </div>
          </div>

          <div
            className={`lg:col-span-7 transition-all duration-1000 ease-out delay-150 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <form onSubmit={handleSubmit} className="card-invert border border-divider rounded-5xl p-7 sm:p-10 shadow-e3">
              <input
                ref={honeypotRef}
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              {/* role="alert" so a submission failure is spoken. Without it the
                  banner appeared silently: a screen reader user pressed send,
                  heard nothing, and had no way to know the message had not
                  gone. Measured — the form contained no live region at all. */}
              {status === 'error' && (
                <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-accent-dark/30 bg-accent/10 p-4">
                  <AlertCircle className="h-5 w-5 text-accent-dark shrink-0 mt-0.5" />
                  <p className="text-sm text-accent-dark leading-relaxed">
                    {t(COPY.sendError, locale)}{' '}
                    <a href="mailto:info@rizmajerdev.com" className="underline font-medium">
                      info@rizmajerdev.com
                    </a>{' '}
                    {t(COPY.sendErrorTail, locale)}
                  </p>
                </div>
              )}
              {status !== 'sent' ? (
                <>
                  <fieldset id="atvilagitas" className="mb-7 scroll-mt-28">
                    <legend className="font-display font-bold text-lg text-ink">{t(COPY.kindLegend, locale)}</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {['project', 'review'].map((k) => (
                        <label
                          key={k}
                          className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                            kind === k ? 'border-primary-light bg-primary/15' : 'border-divider hover:border-primary-light'
                          }`}
                        >
                          <input
                            type="radio"
                            name="kind"
                            value={k}
                            checked={kind === k}
                            onChange={() => setKind(k)}
                            className="mt-1 h-4 w-4 shrink-0 accent-primary"
                          />
                          <span>
                            <span className="block font-semibold text-ink">{t(k === 'project' ? COPY.kindProject : COPY.kindReview, locale)}</span>
                            <span className="mt-1 block text-sm text-muted leading-relaxed">{t(k === 'project' ? COPY.kindProjectNote : COPY.kindReviewNote, locale)}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field name="name" label={t(COPY.fieldName, locale)} required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    {/* One reply channel, whichever the visitor prefers (2026-11-11,
                        Máté: shorter form). An "@" makes it the reply-to address. */}
                    <Field name="email" label={t(COPY.fieldEmail, locale)} required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    {/* "Milyen projekt?" is gone. It was a free-text box asking
                        for the same thing as the message directly below it, and
                        every optional field on a contact form is another reason
                        to close the tab. Four inputs became three; the one that
                        went is the one whose answer the message already
                        contains. Full width now that it is alone on its row. */}
                    {kind === 'review' && (
                      <Field
                        name="website"
                        label={t(COPY.fieldWebsite, locale)}
                        value={form.website}
                        onChange={(v) => setForm({ ...form, website: v })}
                        className="sm:col-span-2"
                      />
                    )}
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="font-semibold text-[13px] text-ink/80 mb-2 block">
                      {t(COPY.fieldMessage, locale)} {kind === 'project' ? <span aria-hidden="true">*</span> : <span className="font-normal text-muted">{t(COPY.optional, locale)}</span>}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      autoComplete="off"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required={kind === 'project'}
                      onInvalid={huValidity}
                      onInput={clearValidity}
                      rows={5}
                      placeholder={t(kind === 'review' ? COPY.reviewPlaceholder : COPY.messagePlaceholder, locale)}
                      className="input-edge w-full bg-background rounded-2xl px-4 py-3.5 text-ink placeholder-ink/55 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                    />
                  </div>

                  {/* Optional extras folded away, so the form reads as three fields. */}
                  <details className="group/more mt-5">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-primary-dark [&::-webkit-details-marker]:hidden">
                      <span aria-hidden="true" className="transition-transform group-open/more:rotate-45">+</span>
                      {t(COPY.moreFields, locale)}
                    </summary>
                    {kind === 'project' && (
                      <Field
                        name="company"
                        label={t(COPY.fieldCompany, locale)}
                        value={form.company}
                        onChange={(v) => setForm({ ...form, company: v })}
                        className="mt-3"
                      />
                    )}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault()
                      setDragging(true)
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragging(false)
                      handleFiles(e.dataTransfer.files)
                    }}
                    /* focus-within rather than a peer variant: the input is a
                       child of this box, not a preceding sibling, so `peer-`
                       would never match. This is the only thing a keyboard
                       user sees when the now-focusable file input takes
                       focus. */
                    className={`mt-5 border-2 border-dashed rounded-3xl p-6 text-center transition-colors cursor-pointer focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15 ${
                      dragging ? 'border-primary bg-primary/5' : 'border-ink/25 hover:border-primary/60'
                    }`}
                  >
                    {/* sr-only, not hidden. `hidden` is display:none, and a
                        display:none input is not focusable — so this control
                        was absent from the tab order entirely and a keyboard
                        user could not attach a file at all. The label is no
                        help: labels are never focusable. Measured before the
                        fix: the form's tab stops ran name, email, company,
                        message, consent, privacy link, submit, with no file
                        input anywhere in the sequence.

                        sr-only keeps it invisible and keeps it focusable; the
                        focus-within ring on the wrapper is what makes that
                        focus visible, since the input itself cannot be seen. */}
                    <input
                      type="file"
                      multiple
                      id="file-up"
                      className="sr-only"
                      onChange={(e) => handleFiles(e.target.files)}
                      accept="image/*,.pdf,.doc,.docx"
                    />
                    <label htmlFor="file-up" className="cursor-pointer block">
                      <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
                      <p className="font-display font-semibold text-ink text-sm">
                        {t(COPY.attachLabel, locale)}
                      </p>
                      {/* The limits were enforced but never stated. Someone
                          only found out about them by having a file quietly
                          disappear. */}
                      <p className="text-xs text-muted mt-1">
                        {t(DROP_HINT(MAX_FILES), locale)}
                      </p>
                      {fileNotice && (
                        <p role="status" className="text-xs text-primary-dark font-medium mt-2">
                          {fileNotice}
                        </p>
                      )}
                      {files.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 justify-center">
                          {files.map((f, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark text-xs px-3 py-1.5 rounded-full font-mono">
                              <CheckCircle2 className="h-3 w-3" />
                              {f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </label>
                  </div>

                  </details>

                  {/* Explicit consent, not an assurance box off to one side.
                      The form collects a name and an email address from
                      visitors in the EU, so the visitor ticks the box and the
                      policy is one click away at the moment of submission.
                      Not posted as a field: it gates the submit button, and
                      the record of consent is the message itself. */}
                  <div className="mt-6 flex items-start gap-3">
                    <input
                      id="consent"
                      aria-invalid={consentError || undefined}
                      aria-describedby={consentError ? "consent-error" : undefined}
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => { setConsent(e.target.checked); setConsentError(false) }}
                      className="input-edge mt-0.5 h-5 w-5 shrink-0 rounded-md bg-background accent-primary focus:ring-4 focus:ring-primary/15 outline-none"
                    />
                    <label htmlFor="consent" className="text-sm text-muted leading-relaxed">
                      {t(COPY.consentLead, locale)}{' '}
                      <Link to="/adatvedelem" className="text-primary-dark underline underline-offset-2">
                        {t(COPY.privacyLink, locale)}
                      </Link>
                    </label>
                  </div>
                  {consentError && (
                  <p id="consent-error" role="alert" className="mt-2 text-sm font-medium text-accent">{t(COPY.consentError, locale)}</p>
                )}

                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">{t(COPY.requiredNote, locale)}</p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? t(COPY.sending, locale) : t(COPY.submit, locale)}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                /* role="status" because success replaces the entire form. On a
                   screen reader the old behaviour was the worst of both: the
                   controls vanished from under the user and nothing said why.
                   Polite rather than assertive — the message has already sent,
                   so it can wait for a pause rather than cutting in. */
                <div role="status" className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">{t(COPY.thanksHeading, locale)}</h3>
                  <p className="text-muted max-w-md mx-auto">
                    {t(COPY.thanksBody, locale)}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>

      </div>
    </section>
  )
}
