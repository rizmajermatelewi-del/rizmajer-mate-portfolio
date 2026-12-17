/* Writes the three public/ files that carry the site's own URL.
   ---------------------------------------------------------------------
   sitemap.xml, robots.txt and llms.txt were maintained by hand, and two of the
   three had drifted:

     - llms.txt published "Foglalás és rendelés: 450 000 Ft-tól", a figure the
       tiers moved past on 2026-08-12 and again on 2026-08-17. Its own footer
       claimed it "deliberately does not repeat any number that comes from a
       data file on the site — the source of prices is src/data/pricing.js",
       which is exactly what it was doing. robots.txt opens the site to
       ChatGPT, Claude and Perplexity on purpose, so the one file written for
       assistants was answering "what does he charge?" with a price 240 000 Ft
       below the real one.

     - sitemap.xml listed every route, which happened to be correct, but
       nothing connected it to ROUTE_PATHS. A seventh route would have been
       invisible to search until somebody remembered this file.

   Runs before `vite build`, which copies public/ at the start of its run — a
   generator that runs afterwards writes files that exist locally and 404 in
   production. knowledge-output.test.js already pins that ordering for
   knowledge.json; static-output.test.js pins it for these.

   The three outputs are gitignored for the same reason knowledge.json is:
   a generated file in version control is a second copy waiting to disagree
   with the first. */

import { execFileSync } from 'node:child_process'
import { writeFile, rename, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const load = (rel) => import(pathToFileURL(path.join(root, rel)).href)

const { SITE_ORIGIN, urlFor } = await load('src/site.js')
const { ROUTE_PATHS } = await load('src/routePaths.js')
const { t } = await load('src/i18n/t.js')
const { stripLocale } = await load('src/i18n/locales.js')
const { ALL_SERVICES, priceLabel } = await load('src/data/services.js')

/* lastmod, derived from git rather than written down.

   The previous version of this file argued against lastmod, and the argument
   was right about what it was aimed at: six hand-edited dates, the newest
   2026-08-12, on pages that had changed since. A date a human maintains goes
   stale the first time somebody forgets it, and a sitemap full of stale dates
   is worse than one with none, because Google learns to ignore the field for
   the whole domain.

   Computing it removes the human. Each route names the sources that can change
   what it publishes, and the date is the last commit touching any of them, so
   the field cannot disagree with the page unless a change was never committed.

   Two ways this can be wrong, and both end in omitting the field rather than
   guessing: a shallow clone reports one commit for everything, which would
   stamp every URL with the same misleading date, and a build from a tarball
   has no git at all. CI therefore checks out with fetch-depth 0. */
const SOURCES_FOR = {
  '/': ['src/App.jsx', 'src/sections', 'src/components', 'src/data', 'src/i18n'],
  '/fejleszto': [
    'src/pages/Fejleszto.jsx',
    'src/data/engineering.js',
    'src/data/projects.js',
    'src/i18n/meta.js',
    'src/i18n/ui.js',
  ],
  /* Named files rather than the whole src/i18n directory. Listing the folder
     was the first draft and it claims too much: a string added for the home
     page would have bumped the date on the ASZF, and a lastmod that runs ahead
     of the content is the exact failure that makes a crawler stop reading the
     field. These two pages render their own text plus one shared label. */
  '/adatvedelem': ['src/pages/PrivacyPolicy.jsx', 'src/i18n/ui.js'],
  '/aszf': ['src/pages/Terms.jsx', 'src/i18n/ui.js'],
  '/mennyibe-kerul-egy-weboldal': ['src/pages/ArUtmutato.jsx', 'src/data/services.js', 'src/sections/ServicesExtras.jsx'],
  '/idopontfoglalo-szalonoknak': ['src/pages/IdopontfoglaloSzalonoknak.jsx', 'src/data/services.js'],
  '/weboldal-keszites-pest-megye': ['src/pages/WeboldalPestMegye.jsx', 'src/data/services.js'],
  '/google-cegprofil-beallitas': ['src/pages/GoogleCegprofil.jsx', 'src/data/pageFaq.js'],
  '/weboldal-karbantartas': ['src/pages/WeboldalKarbantartas.jsx', 'src/data/pageFaq.js', 'src/data/services.js'],
  '/weboldal-szakembereknek': ['src/pages/WeboldalSzakembereknek.jsx', 'src/data/pageFaq.js', 'src/data/services.js'],
  '/munkaim/galeria-antikvitas': ['src/pages/EsettanulmanyGaleria.jsx', 'src/assets/cases/galeria-mobil.webp'],
  '/munkaim/ab-masszazs': ['src/pages/EsettanulmanyAb.jsx', 'src/assets/cases/ab-mobil.webp'],
  '/munkaim/pinter-automentes': ['src/pages/Esettanulmany.jsx', 'src/assets/cases/pinter-mobil.webp'],
}

for (const route of ROUTE_PATHS) {
  if (!SOURCES_FOR[stripLocale(route)]) {
    throw new Error(
      `${route} is in ROUTE_PATHS but has no entry in SOURCES_FOR in ` +
        'scripts/generate-static.mjs, so its sitemap entry would carry no lastmod.'
    )
  }
}

/* Cloudflare's build clones shallow and has no fetch-depth setting, so the
   live sitemap shipped without lastmod. Deepen the clone here instead; if the
   fetch fails (no network, no credentials) the check below still sees a
   shallow repo and the field is omitted as before. */
function isShallow() {
  return (
    execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
      cwd: root,
      encoding: 'utf8',
      stdio: 'pipe',
    }).trim() !== 'false'
  )
}

function gitUsable() {
  try {
    execFileSync('git', ['rev-parse', '--git-dir'], { cwd: root, stdio: 'pipe' })
    if (isShallow()) {
      try {
        execFileSync('git', ['fetch', '--unshallow', '--quiet'], { cwd: root, stdio: 'pipe', timeout: 60_000 })
      } catch {
        /* checked again below */
      }
    }
    return !isShallow()
  } catch {
    return false
  }
}

const GIT_DATES = gitUsable()

function lastmodFor(route) {
  if (!GIT_DATES) return ''
  const sources = SOURCES_FOR[stripLocale(route)]
  try {
    const iso = execFileSync(
      'git',
      ['log', '-1', '--format=%cI', '--', ...sources],
      { cwd: root, encoding: 'utf8', stdio: 'pipe' }
    ).trim()
    /* Date only. The time of day is real and says nothing a crawler uses, and
       a full timestamp makes every rebuild look like a change to anyone
       diffing the file. */
    /* UTC date, not the committer's local one: a commit made after midnight
       in Budapest is still yesterday in UTC, and the build (and the test that
       rejects future dates) runs in UTC. */
    return iso ? `\n    <lastmod>${new Date(iso).toISOString().slice(0, 10)}</lastmod>` : ''
  } catch {
    return ''
  }
}

if (!GIT_DATES) {
  console.log('sitemap: no usable git history, writing <loc> without <lastmod>')
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTE_PATHS.map((route) => `  <url>\n    <loc>${urlFor(route)}</loc>${lastmodFor(route)}\n  </url>`).join('\n')}
</urlset>
`

/* Prose kept verbatim from the hand-written file — the reasoning in it is
   still the reasoning. Only the Sitemap line is derived. */
const robots = `# A named group wins over \`*\` for that crawler, and the bot then ignores \`*\`
# entirely — so each group below has to repeat everything it should be allowed.
# These are listed explicitly rather than left to the wildcard so that turning
# one off later is a one-line change with an obvious meaning, instead of a
# silent gap in a catch-all.
#
# Allowed on purpose: someone asking an assistant for a Hungarian developer is
# a real way to be found, and llms.txt exists so the answer comes from accurate
# figures rather than a guess. Swap Allow for Disallow to reverse it.
#
# Generated by scripts/generate-static.mjs — edit that, not this.

User-agent: *
Allow: /

# Assistant crawlers — answer-time retrieval and search indexing
User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

# Training-corpus crawlers
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`

/* Every price and every URL here is derived. The old file's footer promised
   exactly this and did the opposite; now the promise is enforced by there
   being nowhere to type a number. */
const priceLines = ALL_SERVICES.map((s) => `- ${t(s.name, 'hu')}: ${t(priceLabel(s), 'hu')}`).join('\n')

const llms = `# RizmajerDev — Rizmajer Máté, full-stack fejlesztő

> Magyarországon dolgozó fejlesztő. Kis- és középvállalkozásoknak épít
> weboldalt, foglalási és rendelési rendszert, valamint belső adminisztrációs
> rendszert — jellemzően olyan folyamatokra, amelyek ma telefonon, üzenetben
> és táblázatban mennek. Egy ember csinálja végig, alvállalkozó és
> projektmenedzser nélkül.

Nyelv: magyar. Ügyfélkör: magyar kis- és középvállalkozások.
Kapcsolat: info@rizmajerdev.com

## Oldalak

- [Kezdőlap](${urlFor('/')}): szolgáltatások, munkafolyamat, árak, GYIK és kapcsolatfelvételi űrlap.
- [Fejlesztői profil](${urlFor('/fejleszto')}): technikai háttér és eszközök.
- [Weboldal készítés Pest megye](${urlFor('/weboldal-keszites-pest-megye')}): egyedi weboldal Pest megyei kis vállalkozásoknak, online egyeztetéssel.
- [Időpontfoglaló szalonoknak](${urlFor('/idopontfoglalo-szalonoknak')}): saját online időpontfoglaló masszázs- és szépségszalonoknak, havidíjas platform helyett.
- [Mennyibe kerül egy weboldal?](${urlFor('/mennyibe-kerul-egy-weboldal')}): árak, mitől függnek, és bérelt vs. saját oldal 3 éves összevetésben.
- [Weboldal szakembereknek](${urlFor('/weboldal-szakembereknek')}): weboldal vízszerelőnek, villanyszerelőnek, duguláselhárítónak, autómentőnek, élő példákkal.
- [Google-cégprofil beállítása](${urlFor('/google-cegprofil-beallitas')}): hogyan jelenik meg egy helyi vállalkozás a Google Térképen, és mi a tulajdonos dolga (ellenőrzés).
- [Weboldal karbantartás](${urlFor('/weboldal-karbantartas')}): havidíjas karbantartási csomagok, hűségidő nélküli alapcsomaggal.
- [Esettanulmány: Pintér Autómentés](${urlFor('/munkaim/pinter-automentes')})
- [Esettanulmány: Galéria Antikvitás](${urlFor('/munkaim/galeria-antikvitas')})
- [Esettanulmány: AB Masszázs](${urlFor('/munkaim/ab-masszazs')})
- [Adatvédelmi tájékoztató](${urlFor('/adatvedelem')}): milyen adatot kezel a kapcsolatfelvételi űrlap és meddig.
- [Általános szerződési feltételek](${urlFor('/aszf')}): megrendelés, teljesítés, fizetés és a szellemi tulajdon feltételei.

## Árak

Nyilvános, induló árak — a végleges összeget a funkciók és a projekt
összetettsége alapján, a munka megkezdése előtt rögzítjük, írásban:

${priceLines}

## Amit érdemes tudni

Átadott, élő ügyfélmunkák: Pintér Autómentés (pinterautomentes.hu), Galéria Antikvitás (galeriaantikvitas.hu), AB Masszázs (abmasszazs.hu). A Wok Sun Paphos projekt készül.
Az AI- és automatizálási szolgáltatásokhoz még nincs fizető ügyfélreferencia.
Ezt a webhely is kimondja, és egy pontos válasz ezt sem hagyja ki.

## Megjegyzés

Ez a fájl a webhely tényszerű összefoglalója, hogy a nyelvi modellek pontos
adatból dolgozzanak. Generálja: scripts/generate-static.mjs — az árak forrása
a src/data/services.js, az oldalak listájáé a src/routePaths.js, a webcímeké a
src/site.js. Kézzel szerkesztve a következő build felülírja.
`

for (const [file, contents] of [
  ['public/sitemap.xml', sitemap],
  ['public/robots.txt', robots],
  ['public/llms.txt', llms],
]) {
  /* Write-then-rename, because two test files run this script at the same
     time (routePaths.test.js and static-output.test.js each regenerate in
     beforeAll). A plain write truncates first, so the other file's read
     could land on an empty llms.txt and fail the build at random — it did,
     on 2026-09-24. A rename replaces the file in one step.

     On Windows that rename fails with EPERM while the other process has the
     target open, which failed the build at random and left the .tmp behind
     (2026-10-13). So it retries briefly, and on a real failure removes the
     temp file before throwing. */
  const target = path.join(root, file)
  const temp = `${target}.${process.pid}.tmp`
  await writeFile(temp, contents, 'utf8')
  for (let attempt = 1; ; attempt++) {
    try {
      await rename(temp, target)
      break
    } catch (err) {
      if (attempt >= 5 || !['EPERM', 'EBUSY', 'EACCES'].includes(err.code)) {
        await rm(temp, { force: true })
        throw err
      }
      await new Promise((resolve) => setTimeout(resolve, 100 * attempt))
    }
  }
  console.log(`generated ${file}`)
}
