import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageFaq from '../components/PageFaq.jsx'
import { TIER_FLOORS } from '../data/services.js'
import { forint } from '../data/fx.js'

/* Intent page for "weboldal vízszerelőnek / villanyszerelőnek / duguláselhárítónak",
   added 2026-12-17. The SERP is template shops, so the page leans on the one
   thing they lack: real trade sites. Two are live client sites (Pintér, Krisz &
   Tibi), two are demos and are labelled as demos. Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'

export default function WeboldalSzakembereknek() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Szakiknak</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Weboldal szakembereknek és szakiknak
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          {`Weboldal vízszerelőnek, villanyszerelőnek, duguláselhárítónak, autómentőnek: telefonra készült oldal, ami egy koppintással hívható. Egyedi oldal ${forint(TIER_FLOORS.intro)}-tól.`}
        </p>
        <div className="text-sm text-muted mb-8">Rizmajer Máté, RizmajerDev · Inárcs</div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> egy szakinak nem webshop kell, hanem egy oldal, ami telefonon
            azonnal betölt, megmondja, mit vállalsz és hol, és egy koppintással hívható. Ilyen oldalt készítek
            szakembereknek {forint(TIER_FLOORS.intro)}-tól, a Google-cégprofillal összekötve.
          </p>

          <h2 className={H2}>Mit kell tudnia egy szaki weboldalának?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Hívás egy koppintással.</strong> Aki szerelőt keres, annak baja van, és mobilról keres. A hívás gomb mindig kézre esik.</li>
            <li><strong className="text-ink">Kimondja, mit vállalsz és hol.</strong> A szolgáltatásaid és a települések, ahová kiszállsz, saját szöveggel, nem egy listában a lap alján.</li>
            <li><strong className="text-ink">Gyors mobilon.</strong> Egy lassú oldalról a vevő visszalép, és a következő találatot hívja.</li>
            <li><strong className="text-ink">Egyezik a Google-cégprofiloddal.</strong> Ugyanaz a név, telefonszám és terület a térképen és az oldalon. Erről részletesen a <Link to="/google-cegprofil-beallitas" className={LINK}>Google-cégprofil</Link> oldalon.</li>
            <li><strong className="text-ink">A saját munkáid.</strong> A kocsid, a gépeid, egy előtte–utána fotó: ez győz meg, nem egy stockkép.</li>
          </ul>

          <h2 className={H2}>Élő oldalak szakembereknek</h2>
          <p>
            <strong className="text-ink">Pintér Autómentés, Kakucs.</strong> Autómentés országosan és Pest megyében. A
            bajba jutott sofőr egy koppintással hív, egy másikkal elküldi, hol áll. Mobilon mind a négy Google
            Lighthouse-mérésen 100 pontot kapott.{' '}
            <Link to="/munkaim/pinter-automentes" className={LINK}>Esettanulmány →</Link>
          </p>
          <p>
            <strong className="text-ink">Krisz &amp; Tibi Duguláselhárítás, Kakucs.</strong> 0–24 órás duguláselhárítás
            Pest vármegyében. A „Mi dugult el?” választóval a látogató egy előre kitöltött SMS-t küld, és egy élő óra
            mutatja, hogy most is hívhatók.{' '}
            <a href="https://kriszestibi.hu/" className={LINK}>kriszestibi.hu →</a>
          </p>

          <h2 className={H2}>Bemutató oldalak</h2>
          <p>
            Ezek nem ügyfélmunkák, hanem bemutatók, hogy lásd, milyen lehet a te szakmádban.
          </p>
          <p>
            <strong className="text-ink">Kovács Villanyszerelés (bemutató).</strong> Az árak egy mérőműszer tárcsáján,
            előtte–utána csúszka, ajánlatkérő kismegszakítókkal.{' '}
            <a href="https://demo-bemutatkozo.vercel.app" className={LINK}>Megnézem →</a>
          </p>
          <p>
            <strong className="text-ink">Kormos Autószerviz (bemutató).</strong> A műhely szabad időpontjai és
            időpontfoglalás rendszámmal.{' '}
            <a href="https://demo-szerviz.vercel.app" className={LINK}>Megnézem →</a>
          </p>

          <h2 className={H2}>Hogyan készül?</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong className="text-ink">Rövid hívás.</strong> Mit vállalsz, hol, és mit kellene elintéznie az oldalnak.</li>
            <li><strong className="text-ink">Fotók és adatok.</strong> A saját fotóidat telefonról átküldöd, a szolgáltatásaidat a saját szavaiddal elmondod.</li>
            <li><strong className="text-ink">Fix ár írásban.</strong> Az árakról az <Link to="/mennyibe-kerul-egy-weboldal" className={LINK}>árútmutató</Link> szól.</li>
            <li><strong className="text-ink">Előnézet és élesítés.</strong> A saját telefonodon nézed meg, mielőtt élesbe megy. Utána, ha kéred, a <Link to="/weboldal-karbantartas" className={LINK}>karbantartást</Link> is én viszem.</li>
          </ol>

          <PageFaq path="/weboldal-szakembereknek" />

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
