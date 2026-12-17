import { Link } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import PageFaq from '../components/PageFaq.jsx'
import { SERVICE_GROUPS, RETAINER_HUF } from '../data/services.js'
import { forint } from '../data/fx.js'

/* Intent page for "weboldal karbantartás havidíj", added 2026-12-17. The
   Hungarian SERP had no local provider pages, only English guides. The plans
   are read from the 'havidijak' group in services.js, so this page cannot
   quote a price or an inclusion the home page does not. Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'
const PLANS = SERVICE_GROUPS.find((g) => g.id === 'havidijak').items.filter((item) => item.upkeep)

export default function WeboldalKarbantartas() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Havidíjak</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Weboldal karbantartás havidíjjal
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          {`Weboldal karbantartás ${forint(RETAINER_HUF)}/hó-tól: frissítések, biztonsági mentés, leállásfigyelés és havonta egy apró módosítás. Nincs hűségidő, hónapra felmondható.`}
        </p>
        <div className="text-sm text-muted mb-8">Rizmajer Máté, RizmajerDev · Inárcs</div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> egy weboldal az átadás után sem „kész”. Változik a
            nyitvatartás, az ár, jön egy új fotó, és ha egyszer leáll, jobb, ha nem egy vevőd veszi észre először. A
            karbantartással ezt én viszem, havidíjért, és bármikor felmondhatod.
          </p>

          <h2 className={H2}>Miért kell karbantartás egy weboldalnak?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Az adatok változnak.</strong> Egy elavult nyitvatartás vagy ár rosszabb, mint ha nem is lenne kint.</li>
            <li><strong className="text-ink">A leállás csendes.</strong> Ha az oldal nem tölt be, a vevő nem szól, csak hív valaki mást.</li>
            <li><strong className="text-ink">A mentés akkor kell, amikor már késő megcsinálni.</strong> Rendszeres biztonsági mentéssel egy hiba után visszaáll minden.</li>
          </ul>

          <h2 className={H2}>Csomagok</h2>
          {PLANS.map((plan) => (
            <div key={plan.id} className="rounded-2xl border border-divider p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-ink">{plan.name.hu}</h3>
                <span className="font-semibold text-ink">{forint(plan.priceHuf)}/hó</span>
              </div>
              <p className="mt-2">{plan.problem.hu}</p>
              <ul className="mt-3 space-y-1">
                {plan.includes.map((x) => (
                  <li key={x.hu} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 mt-0.5 text-primary" strokeWidth={2.5} aria-hidden="true" />
                    {x.hu}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm">{plan.timeline.hu}.</p>
            </div>
          ))}

          <h2 className={H2}>Hogyan figyelek az oldaladra?</h2>
          <p>
            Egy automatikus figyelő óránként megnézi, hogy az ügyfeleim oldalai betöltenek-e. Ha valamelyik nem, értesítést
            kapok, és a fenti reakcióidőn belül nekiállok. A módosításokat e-mailben vagy üzenetben kéred, a saját
            szavaiddal, és én írom át.
          </p>
          <p>
            Ha még nincs weboldalad, az árakról az <Link to="/mennyibe-kerul-egy-weboldal" className={LINK}>árútmutató</Link>{' '}
            szól, a Google-ben való megjelenésről pedig a{' '}
            <Link to="/google-cegprofil-beallitas" className={LINK}>Google-cégprofil</Link> oldal.
          </p>

          <PageFaq path="/weboldal-karbantartas" />

          <p className="pt-4">
            <Link to="/#kapcsolat" className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 font-medium text-white">
              Kérj ajánlatot →
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
