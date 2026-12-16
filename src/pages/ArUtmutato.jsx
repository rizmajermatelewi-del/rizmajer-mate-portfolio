import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { TIER_FLOORS, BOOKING_SPLIT, EXISTING_SITE, RETAINER_HUF } from '../data/services'
import { SAAS } from '../sections/ServicesExtras'
import { forint } from '../data/fx'

/* The price guide, added 2026-12-15 from the SEO audit: "mennyibe kerül egy
   weboldal" is the query Hungarian SMEs actually search, and the home page
   only answers it inside a FAQ. Every figure comes from services.js and the
   SaaS range from ServicesExtras, so a repricing cannot leave this page
   quoting the old numbers. Hungarian only, like the legal pages: the query
   it answers is Hungarian. */
const UPDATED = '2026. december'
const MONTHS = 36

const PACKAGES = [
  ['Weboldal: gyors, mobilbarát oldal, kapcsolatfelvétellel, Google-cégprofil összekötve', `${forint(TIER_FLOORS.intro)}-tól`, '1–2 hét'],
  ['Foglalós weboldal: online időpontfoglalás, emlékeztető, értékeléskérés', `${forint(TIER_FLOORS.booking)}-tól, vagy ${forint(BOOKING_SPLIT.upfrontHuf)} + ${forint(BOOKING_SPLIT.monthlyHuf)}/hó (${BOOKING_SPLIT.months} hó)`, '3–6 hét'],
  ['Foglaló a meglévő oldaladra', `${forint(EXISTING_SITE.upfrontHuf)} + ${forint(EXISTING_SITE.monthlyHuf)}/hó (${EXISTING_SITE.months} hó)`, '1–2 hét'],
  ['Egyedi rendszer: rendelés, utalvány, árkalkulátor, szervizfelvétel', `${forint(TIER_FLOORS.order)}-tól`, '3–6 hét'],
]

const [saasLow, saasHigh] = SAAS.booking
const splitFirstYear = BOOKING_SPLIT.upfrontHuf + BOOKING_SPLIT.months * BOOKING_SPLIT.monthlyHuf

const COMPARE = [
  [`Bérelt foglaló, havi ${forint(saasLow)}–${forint(saasHigh)} × ${MONTHS} hó`, `${forint(saasLow * MONTHS)} – ${forint(saasHigh * MONTHS)} (weboldal nélkül)`],
  ['Foglalós weboldal egyben', `${forint(TIER_FLOORS.booking)} + domain/tárhely`],
  ['Foglalós weboldal részletben', `${forint(BOOKING_SPLIT.upfrontHuf)} + ${BOOKING_SPLIT.months} × ${forint(BOOKING_SPLIT.monthlyHuf)} = ${forint(splitFirstYear)} az első évben, utána csak a domain/tárhely, karbantartás csak ha kéred`],
]

const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const TH = 'py-2.5 pr-4 font-semibold text-ink'
const TD = 'py-2.5 pr-4 align-top'

export default function ArUtmutato() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Árak</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Mennyibe kerül egy weboldal 2026-ban?
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          Csomagárak kisvállalkozásoknak, mitől lesz drágább egy weboldal, mi a havi költség, és mikor éri meg
          bérelt foglaló helyett saját.
        </p>
        <div className="text-sm text-muted mb-8">Frissítve: {UPDATED} · Rizmajer Máté, RizmajerDev</div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> egy kisvállalkozói weboldal nálam{' '}
            <strong className="text-ink">{forint(TIER_FLOORS.intro)}-tól</strong>, egy foglalós weboldal{' '}
            <strong className="text-ink">{forint(TIER_FLOORS.booking)}-tól</strong> (vagy {forint(BOOKING_SPLIT.upfrontHuf)} +{' '}
            {forint(BOOKING_SPLIT.monthlyHuf)}/hó, {BOOKING_SPLIT.months} hónapra), egy egyedi rendszer{' '}
            <strong className="text-ink">{forint(TIER_FLOORS.order)}-tól</strong> indul. Mellé évi 15–30 000 Ft domain- és
            tárhelydíj jön, ami a te nevedre fut. A végleges árat a funkciók alapján, a munka előtt, írásban rögzítjük.
          </p>

          <h2 className={H2}>Az árak egy táblázatban</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-sm text-left">
              <thead>
                <tr className="border-b border-divider">
                  <th scope="col" className={TH}>Mit kapsz</th>
                  <th scope="col" className={TH}>Induló ár</th>
                  <th scope="col" className={TH}>Átadás</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map(([what, price, time]) => (
                  <tr key={what} className="border-b border-divider/60">
                    <td className={TD}>{what}</td>
                    <td className={`${TD} text-ink whitespace-nowrap`}>{price}</td>
                    <td className={`${TD} whitespace-nowrap`}>{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={H2}>Mitől lesz drágább vagy olcsóbb?</h2>
          <p>Az ár nem az oldalak számán múlik, hanem azon, mit kell csinálnia az oldalnak:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Csak bemutatkozik:</strong> ki vagy, mit csinálsz, hol, hogyan hívható. Ez a legolcsóbb, mert nincs mögötte üzleti logika.</li>
            <li><strong className="text-ink">Foglalást vagy rendelést vesz fel:</strong> itt már szabályok vannak: szabad időpontok, kapacitás, ütközések, értesítések. Ez a munka nagyobb része.</li>
            <li><strong className="text-ink">A te folyamatodat követi:</strong> árkalkulátor, munkalapszám, utalványbeváltás. Ahol a szabályaid nem férnek bele egy dobozos megoldásba, ott egyedi fejlesztés kell.</li>
            <li><strong className="text-ink">Tartalom:</strong> ha a szövegek és a fotók készen vannak, gyorsabb. Ha együtt kell kitalálni őket, az az ajánlatban külön tétel.</li>
          </ul>

          <h2 className={H2}>Mi kerül még pénzbe a fejlesztésen túl?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Domain és tárhely:</strong> jellemzően évi 15–30 000 Ft, a te nevedre regisztrálva, így látod, mit fizetsz és kinek.</li>
            <li><strong className="text-ink">Karbantartás, ha kéred:</strong> {forint(RETAINER_HUF)}/hó-tól (frissítések, mentés, leállásfigyelés, havi egy apró módosítás). Hűségidő nélkül, hónapra felmondható.</li>
            <li><strong className="text-ink">Foglalási csomag:</strong> {forint(BOOKING_SPLIT.monthlyHuf)}/hó; ebben benne vannak az emlékeztetők és az értékeléskérés.</li>
          </ul>
          <p>Ezen túl csak akkor van költség, ha új funkciót kérsz.</p>

          <h2 className={H2}>Bérelt foglaló vagy saját? Egy példa 3 évre</h2>
          <p>
            A bérelt foglalóprogramok havi {forint(saasLow)}–{forint(saasHigh)} körül mozognak, és ez csak a foglaló:
            weboldal nincs benne, és a díj addig fut, amíg használod.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-sm text-left">
              <thead>
                <tr className="border-b border-divider">
                  <th scope="col" className={TH}>3 év alatt</th>
                  <th scope="col" className={TH}>Összesen</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([what, total]) => (
                  <tr key={what} className="border-b border-divider/60">
                    <td className={TD}>{what}</td>
                    <td className={`${TD} text-ink`}>{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            A bérelt eszköz akkor jobb, ha csak próbálgatnád az online foglalást, vagy nincs szükséged saját weboldalra. A
            saját akkor, ha hosszú távra tervezel, és azt szeretnéd, hogy a vendég a te oldaladon foglaljon, a te
            szabályaid szerint.
          </p>
          <p>
            <Link to="/idopontfoglalo-szalonoknak" className="underline text-primary-dark">
              Szalonoknak: hogyan működik élőben →
            </Link>
          </p>
          <p>
            Ezekből az árakból készült munkák:{' '}
            <Link to="/munkaim/pinter-automentes" className="underline text-primary-dark">Pintér Autómentés</Link>,{' '}
            <Link to="/munkaim/galeria-antikvitas" className="underline text-primary-dark">Galéria Antikvitás</Link>,{' '}
            <Link to="/munkaim/ab-masszazs" className="underline text-primary-dark">AB Masszázs</Link>.
            Pest megyei vállalkozásoknak:{' '}
            <Link to="/weboldal-keszites-pest-megye" className="underline text-primary-dark">weboldal készítés Pest megyében →</Link>
          </p>

          <h2 className={H2}>Hogyan kapsz pontos árat?</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Kérj egy <Link to="/#atvilagitas" className="underline text-primary-dark">ingyenes weboldal-átvilágítást</Link>,
              vagy írj, hogy mire lenne szükséged.
            </li>
            <li>Egy rövid egyeztetés után írásban, tételesen megkapod az árat és a határidőt.</li>
            <li>A munka csak ezután indul; az ár a megbeszélt funkciókra fix.</li>
          </ol>
          <p>
            Élő ügyfélmunkáim:{' '}
            <a href="https://pinterautomentes.hu" className="underline text-primary-dark">Pintér Autómentés</a>,{' '}
            <a href="https://galeriaantikvitas.hu" className="underline text-primary-dark">Galéria Antikvitás</a> és{' '}
            <a href="https://abmasszazs.hu" className="underline text-primary-dark">AB Masszázs</a>.
          </p>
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
