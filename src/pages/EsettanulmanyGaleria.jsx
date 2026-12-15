import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import galeriaMobil from '../assets/cases/galeria-mobil.webp'

/* Case study, added 2026-12-15 from the SEO audit, with József's OK to be
   named. Every claim is one the live site makes or the build record shows
   (vault: Galeria Antikvitas). Left out on purpose: online card payment
   (built, tested in the Stripe sandbox, not switched on; add it when it is),
   prices, traffic numbers and the owner's private details. Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'

export default function EsettanulmanyGaleria() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Esettanulmány</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          Galéria Antikvitás: online vitrin egy régiségboltnak
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          Online katalógus egy régiségboltnak: a vevő kategóriák és keresés alapján böngészik, a tulajdonos pedig
          telefonról tölti fel az új darabokat. Élő oldal: galeriaantikvitas.hu.
        </p>
        <div className="text-sm text-muted mb-8">
          Budapest XI., Bikás park · élő 2026 decembere óta:{' '}
          <a href="https://galeriaantikvitas.hu" className={LINK}>galeriaantikvitas.hu</a>
        </div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> egy régiségbolt kincse a vitrinben van, de azt csak az látja,
            aki betér. Az oldal a vitrint teszi fel az internetre úgy, hogy a tulajdonos maga, a telefonjáról tartja
            naprakészen.
          </p>

          <figure className="my-8">
            <img
              src={galeriaMobil}
              width={390}
              height={844}
              loading="lazy"
              decoding="async"
              alt="A galeriaantikvitas.hu vitrinje mobilon: kategóriaszűrők darabszámmal, rendezés, két Zsolnay váza tételszámmal, alul Hívás gomb"
              className="mx-auto w-full max-w-[18rem] h-auto rounded-3xl border border-divider shadow-e2"
            />
            <figcaption className="text-center text-sm text-muted mt-3">A vitrin mobilon, kategóriaszűrőkkel.</figcaption>
          </figure>

          <h2 className={H2}>A kiindulás</h2>
          <p>
            A Galéria Antikvitás 1991 óta működik a Bikás parknál: arany- és ezüstfelvásárlás, régiségek adás-vétele,
            hagyatékok. Weboldala nem volt, csak Facebook-oldala. Ők kerestek meg telefonon, hogy kellene egy oldal.
          </p>

          <h2 className={H2}>Amit megoldottunk</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Online vitrin.</strong> A darabok kategóriák és alkategóriák szerint (Zsolnay, porcelán, kerámia, ezüst, festmény, óra, érme és a többi), kereséssel és szűrőkkel. Minden szűrés linkként megosztható, így egy darabot vagy egy kategóriát el lehet küldeni Messengeren.</li>
            <li><strong className="text-ink">Telefonról kezelhető admin.</strong> A tulajdonos a boltban, a telefonjáról tölt fel új darabot: fotó, leírás, kategória, és egy kapcsolóval jelöli, ha eladta. Az új tétel azonnal megjelenik az oldalon.</li>
            <li><strong className="text-ink">Biztonságos belépés jelszó nélkül.</strong> Az adminba csak két megadott e-mail-cím léphet be, egy e-mailben érkező egyszer használatos kóddal. Az admin címe sehol nincs kiírva.</li>
            <li><strong className="text-ink">Egységes fotók.</strong> A bolt saját fotóiból 82 darab került fel, mindegyik ugyanarra a háttérre téve, így a vitrin rendezett, mint egy aukciós katalógus.</li>
            <li><strong className="text-ink">Látogatás.</strong> Nyitvatartás „Most nyitva” jelzéssel, metró- és buszmegálló, saját, sütimentes térkép. A Google Térkép csak kattintásra töltődik be.</li>
            <li><strong className="text-ink">Az ő arculatuk.</strong> A bolt cégtáblájának színei (sötét türkiz, arany, krém) és a táblán lévő logó, újrarajzolva.</li>
          </ul>

          <h2 className={H2}>Az eredmény</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Lighthouse mobilon: 100 / 100 / 100 / 100</strong> (teljesítmény, akadálymentesség, bevált gyakorlatok, keresőoptimalizálás).</li>
            <li>Saját domain a cég nevén: galeriaantikvitas.hu, Google Search Console-ban beküldve, biztonsági fejlécekkel és adatvédelmi tájékoztatóval.</li>
            <li>A tulajdonos önállóan kezeli a kínálatot: nem kell senkinek szólnia, ha új darab érkezik.</li>
          </ul>

          <h2 className={H2}>Mit tanultam belőle?</h2>
          <p>
            Egy boltnak nem egy szép oldal kell, hanem egy, amit ő maga tud frissíteni. Ha minden új darabhoz fejlesztő
            kell, a vitrin egy hónap múlva elavul. Ezért az admin a telefonra készült: kevés mező, nagy gombok, fotó
            közvetlenül a kamerából.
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
