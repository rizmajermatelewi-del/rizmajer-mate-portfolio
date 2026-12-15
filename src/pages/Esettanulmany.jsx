import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import pinterMobil from '../assets/cases/pinter-mobil.webp'

/* Case study, added 2026-12-15 from the SEO audit: the three live client
   sites had one line on the home page and nothing a search engine or a
   prospect could read. Every claim is one the live site makes or the build
   record shows (vault: Pinter Automentes). Left out on purpose: the price
   (his business), Search Console numbers (too early to mean anything) and
   review quotes (his OK on quoting them is still open). Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'

export default function Esettanulmany() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Esettanulmány</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Pintér Autómentés: weboldal egy autómentőnek
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          Hogyan készült egy autómentő weboldal, ahol a bajba jutott sofőr egy gombbal hív, és egy másikkal elküldi, hol
          áll. Élő oldal: pinterautomentes.hu.
        </p>
        <div className="text-sm text-muted mb-8">
          Kakucs · élő 2026 novembere óta:{' '}
          <a href="https://pinterautomentes.hu" className={LINK}>pinterautomentes.hu</a>
        </div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> egy autómentőt akkor keresnek, amikor baj van: az út szélén,
            telefonról, idegesen. Ezért az oldal egy dologra épül: a sofőr egy koppintással hívjon, és egy másikkal
            elküldje, hol áll.
          </p>

          <figure className="my-8">
            <img
              src={pinterMobil}
              width={390}
              height={844}
              loading="lazy"
              decoding="async"
              alt="A pinterautomentes.hu mobilon: Autómentés országosan és Pest megyében, Hívás gomb és Helyzetem elküldése gomb, alatta a platós autómentő fotója"
              className="mx-auto w-full max-w-[18rem] h-auto rounded-3xl border border-divider shadow-e2"
            />
            <figcaption className="text-center text-sm text-muted mt-3">A kezdőképernyő mobilon.</figcaption>
          </figure>

          <h2 className={H2}>A kiindulás</h2>
          <p>
            Pintér Miklós Kakucsról dolgozik, autómentéssel és járműszállítással, országosan és Pest megyében. Weboldala
            nem volt; a Facebook-oldala és a Google-cégprofilja vitte az ügyfeleket.
          </p>

          <h2 className={H2}>Amit megoldottunk</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Hívás egy koppintással.</strong> A telefonszám nagy gombon áll a tetején, mobilon pedig egy hívósáv jelenik meg alul, amint a felső gomb kigördül a képből.</li>
            <li><strong className="text-ink">„Helyzetem elküldése” gomb.</strong> A sofőr egy gombbal SMS-ben vagy WhatsAppon elküldi a pontos helyét, Google Maps-linkkel. Ha nem engedi a helymeghatározást, beírhatja kézzel. A hely csak az elküldött üzenetbe kerül, az oldal nem tárolja.</li>
            <li><strong className="text-ink">„Mit mondjon telefonon?”</strong> Rövid útmutató, hogy a hívás gyors legyen: mi történt, hol, milyen jármű.</li>
            <li><strong className="text-ink">Hol vállalja?</strong> Saját, sütimentes térkép a szolgáltatási területről. A Google Térkép csak kattintásra töltődik be.</li>
            <li><strong className="text-ink">Helyi aloldalak.</strong> Kilenc aloldal a környék településeire és az M5-ös autópályára, hogy aki ott keres autómentőt, megtalálja.</li>
            <li><strong className="text-ink">Az ő anyagai.</strong> A saját fotói, logója és szövegei. A fotókon az ő valódi platós járművei láthatók, nem stockképek.</li>
          </ul>

          <h2 className={H2}>Az eredmény</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Lighthouse mobilon: 100 / 100 / 100 / 100</strong> (teljesítmény, akadálymentesség, bevált gyakorlatok, keresőoptimalizálás).</li>
            <li>Biztonsági fejlécek, adatvédelmi tájékoztató, saját domain a nevére: pinterautomentes.hu.</li>
            <li>Gyors még gyenge mobilnetes kapcsolaton is, mert az oldal szinte csak HTML és kép: nincs mögötte nehéz keretrendszer.</li>
          </ul>

          <h2 className={H2}>Mit tanultam belőle?</h2>
          <p>
            Egy segélyhívó jellegű oldalon minden másodperc számít. Ami nem segít hívni vagy helyet küldeni, az lassít.
            Ezért a hívógombok soha nem várnak animációra, és minden mozgás kikapcsol, ha a telefon a csökkentett mozgást
            kéri.
          </p>
          <p className="pt-2">
            <strong className="text-ink">Neked is ilyen kellene?</strong>{' '}
            <Link to="/ingyenes-atvilagitas" className={LINK}>Kérj ingyenes weboldal-átvilágítást</Link>, vagy{' '}
            <Link to="/mennyibe-kerul-egy-weboldal" className={LINK}>nézd meg az árakat</Link>.
          </p>
        </div>
      </div>
    </main>
  )
}
