import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { TIER_FLOORS, BOOKING_SPLIT, EXISTING_SITE } from '../data/services'
import { forint } from '../data/fx'

/* Local service page, added 2026-12-16 (S7 of the SEO audit). The proof is
   the three live client sites, and every claim about them is one their case
   studies already make. Meetings are online only (Máté, 2026-12-16), so the
   page never promises an in-person visit. The Pest/Budapest areaServed lives
   on the shared ProfessionalService node, not here. Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const H3 = 'font-semibold text-ink'
const LINK = 'underline text-primary-dark'

export default function WeboldalPestMegye() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Pest megye</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Weboldal készítés Pest megyében
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          {/* One template string: the description reader puts a space between JSX text nodes ("Ft -tól"). */}
          {`Weboldal helyi vállalkozásoknak Pest megyében és Budapesten, Inárcsról. Élő munkák Kakucson, Inárcson és a XI. kerületben. Egyedi oldal ${forint(TIER_FLOORS.intro)}-tól.`}
        </p>
        <div className="text-sm text-muted mb-8">Rizmajer Máté, RizmajerDev · Inárcs</div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> Inárcsról dolgozom, a környék kis vállalkozásainak készítek
            weboldalt: eddig egy autómentőnek, egy masszázsszalonnak és egy régiségboltnak. Egyedi weboldal{' '}
            <strong className="text-ink">{forint(TIER_FLOORS.intro)}-tól</strong>, online foglalással{' '}
            <strong className="text-ink">{forint(TIER_FLOORS.booking)}-tól</strong>. Mindent online intézünk, telefonon,
            videóhívásban és e-mailben, így neked egy percet sem kell utaznod miatta.
          </p>

          <h2 className={H2}>Miben más egy helyi cég weboldala?</h2>
          <p>
            A vevő itt ritkán a cégnevedre keres. Arra keres, amire szüksége van, és mellé írja a települést:
            „autómentő Dabas”, „masszázs Inárcs”. Ha az oldalad nem mondja ki, hol és mit vállalsz, a Google nem tudja,
            kinek mutassa.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Kimondja, hol dolgozol.</strong> Ahol tényleg vállalsz munkát, az saját szöveggel szerepel az oldalon, nem egy településlistaként a láblécben.</li>
            <li><strong className="text-ink">Egyezik a Google-cégprofiloddal.</strong> A név, a cím, a telefonszám és a nyitvatartás ugyanaz a térképes találatban és a weboldalon. <Link to="/google-cegprofil-beallitas" className={LINK}>Hogyan állítom be? →</Link></li>
            <li><strong className="text-ink">Telefonra készül.</strong> Aki a környéken keres, többnyire mobilról, útközben keres. A legfontosabb gomb (hívás, foglalás, útvonal) mindig kézre esik.</li>
            <li><strong className="text-ink">Gyors.</strong> A Pintér Autómentés és a Galéria Antikvitás oldala mobilon mind a négy Google Lighthouse-mérésen 100 pontot kapott.</li>
          </ul>

          <h2 className={H2}>Munkáim a környéken</h2>
          <p>
            <strong className="text-ink">Pintér Autómentés, Kakucs.</strong> Autómentés országosan és Pest megyében. A
            bajba jutott sofőr egy koppintással hív, egy másikkal elküldi, hol áll, és kilenc helyi aloldal szól a
            környék településeiről és az M5-ösről.{' '}
            <Link to="/munkaim/pinter-automentes" className={LINK}>Esettanulmány →</Link>
          </p>
          <p>
            <strong className="text-ink">AB Masszázs, Inárcs.</strong> Egyszemélyes masszázsszalon. A vendég maga foglal
            időpontot az oldalon, a foglalás pedig egyenesen a szalon Google-naptárába kerül.{' '}
            <Link to="/munkaim/ab-masszazs" className={LINK}>Esettanulmány →</Link>{' '}
            <Link to="/idopontfoglalo-szalonoknak" className={LINK}>Időpontfoglaló szalonoknak →</Link>
          </p>
          <p>
            <strong className="text-ink">Galéria Antikvitás, Budapest XI.</strong> Régiségbolt a Bikás parknál. Online
            vitrin kategóriákkal és kereséssel, amit a tulajdonos maga tölt fel a telefonjáról.{' '}
            <Link to="/munkaim/galeria-antikvitas" className={LINK}>Esettanulmány →</Link>
          </p>
          <p>
            Szerelő, autómentő vagy duguláselhárító vagy? Nézd meg a{' '}
            <Link to="/weboldal-szakembereknek" className={LINK}>weboldal szakembereknek</Link> oldalt, az átadás
            utáni gondozásról pedig a <Link to="/weboldal-karbantartas" className={LINK}>karbantartás</Link> szól.
          </p>

          <h2 className={H2}>Hogyan dolgozunk, ha nem találkozunk személyesen?</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong className="text-ink">Rövid hívás vagy videóhívás.</strong> Mit csinálsz, hol, kiknek, és mit kellene elintéznie az oldalnak.</li>
            <li><strong className="text-ink">Kérdőív.</strong> A szolgáltatásaidról, áraidról és nyitvatartásodról, a saját szavaiddal. Ebből lesz a szöveg.</li>
            <li><strong className="text-ink">Fotók.</strong> A saját fotóidat telefonról átküldöd. Ha nincs elég, megbeszéljük, mit érdemes lefotózni.</li>
            <li><strong className="text-ink">Fix ár és határidő írásban.</strong> Átadás jellemzően 3–6 hét.</li>
            <li><strong className="text-ink">Előnézet.</strong> Élesítés előtt egy linken, a saját telefonodon nézed meg és hagyod jóvá.</li>
          </ol>

          <h2 className={H2}>Gyakori kérdések</h2>
          <h3 className={H3}>Kell személyesen találkoznunk?</h3>
          <p>
            Nem kell. Telefonon, videóhívásban és e-mailben mindent el tudunk intézni, a kész oldalt pedig egy előnézeti
            linken nézed meg.
          </p>
          <h3 className={H3}>Csak Pest megyei cégeknek dolgozol?</h3>
          <p>
            Nem, az ország bármely részéről vállalok munkát. De a munkáim itt vannak, és a helyi keresést itt próbáltam
            ki élesben.
          </p>
          <h3 className={H3}>Mennyibe kerül?</h3>
          <p>
            Egyedi weboldal {forint(TIER_FLOORS.intro)}-tól, online foglalással {forint(TIER_FLOORS.booking)}-tól, vagy{' '}
            {forint(BOOKING_SPLIT.upfrontHuf)} + {forint(BOOKING_SPLIT.monthlyHuf)}/hó {BOOKING_SPLIT.months} hónapra.
            Részletesen az <Link to="/mennyibe-kerul-egy-weboldal" className={LINK}>árútmutatóban</Link>.
          </p>
          <h3 className={H3}>Már van weboldalam. Azzal mi legyen?</h3>
          <p>
            Online foglalást a meglévő oldaladra is tudok tenni: {forint(EXISTING_SITE.upfrontHuf)} +{' '}
            {forint(EXISTING_SITE.monthlyHuf)}/hó. Ha nem tudod, mi hiányzik belőle, kérj{' '}
            <Link to="/#atvilagitas" className={LINK}>ingyenes átvilágítást</Link>.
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
