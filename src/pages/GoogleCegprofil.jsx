import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageFaq from '../components/PageFaq.jsx'

/* Intent page for "google cégprofil létrehozása", added 2026-12-17. The SERP
   held only Google's own help pages, so a plain, honest how-it-works page has
   room. Every claim is something done for a real client (Krisz & Tibi, Dec
   2026). The page never promises a ranking or a timeline Google controls, and
   it says plainly that verification is the owner's job. Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'

export default function GoogleCegprofil() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Google Térkép</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Google-cégprofil beállítása helyi vállalkozásoknak
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          {'Google-cégprofil létrehozása és beállítása, hogy megjelenj a Térképen: kategória, szolgáltatási terület, nyitvatartás és weboldal. Mit intézek én, és mit csak te tudsz.'}
        </p>
        <div className="text-sm text-muted mb-8">Rizmajer Máté, RizmajerDev · Inárcs</div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> a Google-cégprofil ingyenes, és ettől jelensz meg a Google
            Térképen és a „… a közelben” keresésekben. Beállítom, és összekötöm a weboldaladdal, hogy minden adat
            egyezzen. Egy lépést viszont csak te tudsz elvégezni: a Google a vállalkozás tulajdonosától kéri az
            ellenőrzést.
          </p>

          <h2 className={H2}>Miért számít a cégprofil?</h2>
          <p>
            Aki a környéken keres valamit („duguláselhárítás Dabas”, „masszázs Inárcs”), annak a Google a találatok
            tetején egy térképet mutat néhány céggel. Sürgős szolgáltatásnál sokan innen hívnak, még mielőtt bármelyik
            weboldalt megnyitnák. Ellenőrzött cégprofil nélkül ebben a dobozban nem szerepelhetsz.
          </p>

          <h2 className={H2}>Mit állítok be?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">A pontos név és a fő kategória.</strong> Ugyanaz a név, ami a weboldaladon áll, és az a kategória, amire a vevőid keresnek.</li>
            <li><strong className="text-ink">Cím vagy szolgáltatási terület.</strong> Ha te mész ki az ügyfélhez, a címed rejtve marad, és a települések jelennek meg, ahová kiszállsz.</li>
            <li><strong className="text-ink">Telefonszám és nyitvatartás.</strong> Ha 0–24 órában hívható vagy, az is így szerepel.</li>
            <li><strong className="text-ink">Weboldal és leírás.</strong> A profil a weboldaladra mutat, a leírás pedig a saját szavaiddal mondja el, mit vállalsz.</li>
            <li><strong className="text-ink">Ugyanazok az adatok a weboldalon.</strong> A weboldal rejtett szerkezeti adataiba (schema.org) ugyanaz a név, telefonszám és terület kerül, így a Google biztosan összekapcsolja a kettőt.</li>
          </ul>

          <h2 className={H2}>Amit csak te tudsz megcsinálni</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Az ellenőrzés.</strong> A Google ma sokszor egy rövid videót kér: egy felvételben, vágás nélkül mutasd meg a kocsidat vagy az üzletedet, a szerszámaidat, és valamit, ami bizonyítja, hogy a tiéd (például ahogy kulccsal kinyitod). Ezt a tulajdonos telefonjáról kell feltölteni, helyetted nem lehet.</li>
            <li><strong className="text-ink">Fotók.</strong> A saját munkáidról, a kocsidról, a gépeidről. Telefonnal készült képek is jók.</li>
            <li><strong className="text-ink">Értékelések.</strong> Valódi ügyfelektől, és mindenkitől kérd, ne csak az elégedettektől: a Google tiltja, hogy csak a jó véleményeket kérd be.</li>
          </ul>

          <h2 className={H2}>Élő példa</h2>
          <p>
            <strong className="text-ink">Krisz &amp; Tibi Duguláselhárítás, Kakucs.</strong> 0–24 órás duguláselhárítás
            Pest vármegyében. Néhány nap alatt elkészült a weboldal (<a href="https://kriszestibi.hu/" className={LINK}>kriszestibi.hu</a>),
            a cégprofil weboldallal, nyitvatartással és leírással, és a Google Search Console-ban is beküldtem az oldalt.
          </p>
          <p>
            Weboldal nélkül a cégprofil csak félmunka: a Térképről sokan továbbkattintanak, hogy megnézzék, kik
            vagytok. Erről szól a{' '}
            <Link to="/weboldal-szakembereknek" className={LINK}>weboldal szakembereknek</Link> oldal, a helyi
            részletekről pedig a <Link to="/weboldal-keszites-pest-megye" className={LINK}>Pest megyei oldal</Link>.
          </p>

          <PageFaq path="/google-cegprofil-beallitas" />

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
