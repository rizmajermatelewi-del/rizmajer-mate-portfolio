import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import abMobil from '../assets/cases/ab-mobil.webp'

/* Case study, added 2026-12-15 from the SEO audit, with the salon's OK to
   be named. Every claim is one the live site does (vault: AB Masszázs;
   online booking live since 2026-12-01). Only the 100 Lighthouse scores
   are claimed (performance was 89). Left out on purpose: reminders (not
   confirmed for this site), booking numbers, the Google Maps ranking (that
   is her Business Profile, not the site). Hungarian only. */
const H2 = 'font-display font-semibold text-xl text-ink mt-10 mb-3'
const LINK = 'underline text-primary-dark'

export default function EsettanulmanyAb() {
  return (
    <main className="min-h-screen bg-background text-ink font-body px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="flex w-fit items-center gap-2 py-3 text-sm font-medium text-primary-dark lift-on-hover mb-7">
          <ArrowLeft className="h-4 w-4" /> Vissza a főoldalra
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Esettanulmány</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">
          AB Masszázs: online foglalás egy masszázsszalonnak
        </h1>
        {/* The first <p> becomes the meta description (see i18n/meta.js). */}
        <p className="text-muted leading-relaxed mb-3">
          Online időpontfoglalás egy egyszemélyes masszázsszalonnak Inárcson: a vendég maga foglal, a foglalás a szalon
          Google-naptárába kerül. Élő oldal: abmasszazs.hu.
        </p>
        <div className="text-sm text-muted mb-8">
          Inárcs · online foglalás 2026 decembere óta:{' '}
          <a href="https://abmasszazs.hu" className={LINK}>abmasszazs.hu</a>
        </div>

        <div className="text-muted leading-relaxed space-y-4">
          <p>
            <strong className="text-ink">Röviden:</strong> egy egyszemélyes szalonban a terapeuta kezelés közben nem tud
            telefont felvenni. Az oldalon a vendég maga foglal időpontot, a foglalás pedig egyenesen a szalon
            Google-naptárába kerül.
          </p>

          <figure className="my-8">
            <img
              src={abMobil}
              width={390}
              height={844}
              loading="lazy"
              decoding="async"
              alt="Az abmasszazs.hu foglalóoldala mobilon: Időpontfoglalás, kezelésválasztó svédmasszázzsal és árakkal, alul Foglalás, Messenger és Útvonal gomb"
              className="mx-auto w-full max-w-[18rem] h-auto rounded-3xl border border-divider shadow-e2"
            />
            <figcaption className="text-center text-sm text-muted mt-3">A foglalás első lépése mobilon.</figcaption>
          </figure>

          <h2 className={H2}>A kiindulás</h2>
          <p>
            Az AB Masszázs egyszemélyes masszázsszalon Inárcson: svédmasszázs, Yumeiho, talpreflexológia. Az időpontok
            eddig telefonon és üzenetben egyeztetve érkeztek, sokszor kezelés közben.
          </p>

          <h2 className={H2}>Amit megoldottunk</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Online foglalás, négy lépésben.</strong> Kezelés, nap, szabad időpont, adatok, és kész. A vendég csak a valóban szabad időpontokat látja.</li>
            <li><strong className="text-ink">A saját naptára a forrás.</strong> A rendszer a szalon Google-naptárát olvassa: amit a terapeuta kézzel beír (egy telefonos foglalást vagy egy szabadnapot), az a weboldalon is foglaltnak számít.</li>
            <li><strong className="text-ink">Pihenőidő magától.</strong> Két kezelés között 30 perc marad, ezt a rendszer betartja.</li>
            <li><strong className="text-ink">Visszaigazolás és lemondás.</strong> A vendég e-mailben visszaigazolást kap egy lemondás gombbal. A lemondott időpont azonnal újra szabad lesz.</li>
            <li><strong className="text-ink">Ajándékutalvány.</strong> Utalványt is lehet kérni a weboldalon.</li>
            <li><strong className="text-ink">Kezelésenként külön oldal.</strong> Mindhárom kezelésnek saját aloldala van, hogy aki rákeres, megtalálja.</li>
            <li><strong className="text-ink">Az ő hangján.</strong> A szövegek a szalon saját válaszaiból készültek, magázva, ahogy a vendégeivel beszél.</li>
          </ul>

          <h2 className={H2}>Az eredmény</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-ink">Lighthouse mobilon: 100 akadálymentesség, 100 bevált gyakorlatok, 100 keresőoptimalizálás.</strong></li>
            <li>Saját domain: abmasszazs.hu, biztonsági fejlécekkel, adatvédelmi tájékoztatóval és sütimentes térképpel.</li>
            <li>Nincs külön adatbázis és nincs havidíjas foglalóprogram: a foglalások a szalon saját naptárában vannak.</li>
          </ul>

          <h2 className={H2}>Mit tanultam belőle?</h2>
          <p>
            Egy kis szalonnak nem új rendszert kell megtanulnia, hanem azt kell használnia, amit már ismer. Ezért a
            foglaló a terapeuta saját Google-naptárára épül: semmi új felület, és ami a naptárban van, az a weboldalon is
            igaz.
          </p>
          <p className="pt-2">
            <strong className="text-ink">Neked is ilyen kellene?</strong>{' '}
            <Link to="/idopontfoglalo-szalonoknak" className={LINK}>Időpontfoglaló szalonoknak</Link>,{' '}
            <Link to="/ingyenes-atvilagitas" className={LINK}>ingyenes weboldal-átvilágítás</Link>, vagy{' '}
            <Link to="/mennyibe-kerul-egy-weboldal" className={LINK}>az árak</Link>.
          </p>
        </div>
      </div>
    </main>
  )
}
