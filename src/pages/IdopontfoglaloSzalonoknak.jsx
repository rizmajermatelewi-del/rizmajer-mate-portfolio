import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { TIER_FLOORS, BOOKING_SPLIT, EXISTING_SITE } from '../data/services'
import { forint } from '../data/fx'

/* Niche lander for salons, added 2026-12-15 from the SEO audit: booking-tool
   vendors own the per-trade booking SERPs and nobody independent answers
   them. AB Masszázs is the proof, and every claim about it is one the live
   site does (booking live since 2026-12-01). Reminders are offered in the
   package but not claimed for AB. Prices from services.js, cost comparison
   left to the price guide. Hungarian only, like ArUtmutato. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'

export default function IdopontfoglaloSzalonoknak() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Szalonoknak</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Online időpontfoglaló szalonoknak
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          Online időpontfoglalás fodrásznak, kozmetikának, masszázsszalonnak: a vendég maga foglal, te a naptáradban
          látod. Élő példa: AB Masszázs, Inárcs.
        </p>
        <div className="text-sm text-muted mb-8">Rizmajer Máté, RizmajerDev</div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> a vendég a weboldaladon maga választ kezelést, napot és szabad
            időpontot, és azonnal visszaigazolást kap. Te a saját Google-naptáradban látod, ki jön és mikor. A
            telefonálgatás és az üzenetváltás elmarad, a dupla foglalás kizárt. Foglalós weboldal{' '}
            <strong className="text-ink">{forint(TIER_FLOORS.booking)}-tól</strong>, vagy{' '}
            <strong className="text-ink">
              {forint(BOOKING_SPLIT.upfrontHuf)} + {forint(BOOKING_SPLIT.monthlyHuf)}/hó
            </strong>{' '}
            {BOOKING_SPLIT.months} hónapra. Meglévő oldalra{' '}
            <strong className="text-ink">
              {forint(EXISTING_SITE.upfrontHuf)} + {forint(EXISTING_SITE.monthlyHuf)}/hó
            </strong>
            .
          </p>

          <h2 className={H2}>Mit old meg?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Kezelés közben nem kell telefont felvenni.</strong> Este, hétvégén, kezelés alatt is lehet foglalni, te pedig nem veszítesz el egy hívást sem.</li>
            <li><strong className="text-ink">Nincs „melyik nap jó?” üzenetváltás.</strong> A vendég csak a valóban szabad időpontokat látja.</li>
            <li><strong className="text-ink">Nincs ütközés.</strong> Amit a naptáradba kézzel beírsz, az a weboldalon is foglaltnak számít.</li>
            <li><strong className="text-ink">A lemondás nem a te dolgod.</strong> A vendég a visszaigazoló e-mailből egy gombbal lemondja, az időpont pedig újra szabad lesz.</li>
          </ul>

          <h2 className={H2}>Élő példa: AB Masszázs, Inárcs</h2>
          <p>
            Az <a href="https://abmasszazs.hu" className={LINK}>abmasszazs.hu</a> online foglalója 2026 decembere óta él:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>A vendég kiválasztja a kezelést, a napot és a szabad időpontot, majd megadja az adatait.</li>
            <li>A foglalás azonnal bekerül a szalon Google-naptárába.</li>
            <li>A vendég e-mailben visszaigazolást kap, benne egy lemondás gombbal.</li>
            <li>Két kezelés között 30 perc pihenő marad, ezt a rendszer magától betartja.</li>
            <li>Ajándékutalványt is lehet online kérni, ugyanazon az oldalon.</li>
          </ol>
          <p>Nem kell külön appot letölteni, sem regisztrálni: a vendég a szalon saját weboldalán foglal.</p>
          <p>
            <Link to="/munkaim/ab-masszazs" className={LINK}>Nézd meg részletesen: AB Masszázs esettanulmány →</Link>
          </p>

          <h2 className={H2}>Mi van benne a foglalós weboldal csomagban?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Egyedi weboldal, mobilra tervezve, Google-cégprofillal összekötve.</li>
            <li>Online foglalás a te kezeléseiddel, időtartamaiddal és nyitvatartásoddal.</li>
            <li>Kapacitás- és időpontkezelés, hogy ne legyen ütközés.</li>
            <li>Emlékeztető a látogatás előtt, értékeléskérés utána (a foglalási csomaggal).</li>
            <li>A domain és a forráskód a tiéd.</li>
          </ul>

          <h2 className={H2}>Bérelt foglaló vagy saját?</h2>
          <p>
            A bérelt foglalóprogram akkor jó, ha csak kipróbálnád az online foglalást. A saját akkor éri meg, ha hosszú
            távra tervezel, a vendég a te oldaladon foglaljon, és a te szabályaid szerint. A 3 éves költségösszevetés az{' '}
            <Link to="/mennyibe-kerul-egy-weboldal" className={LINK}>árútmutatóban</Link> van.
          </p>

          <h2 className={H2}>Kezdés</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Írj, vagy kérj <Link to="/ingyenes-atvilagitas" className={LINK}>ingyenes weboldal-átvilágítást</Link>.
            </li>
            <li>Megbeszéljük a kezeléseidet, a nyitvatartásodat és a szabályaidat (pihenőidő, utolsó kezdés).</li>
            <li>Írásban megkapod a fix árat és a határidőt; átadás jellemzően 3–6 hét.</li>
          </ol>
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
