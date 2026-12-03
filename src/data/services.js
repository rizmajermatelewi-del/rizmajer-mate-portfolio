import { forint, priceEn } from './fx.js'

/* The one place the offer lives.

   Until 2026-09-24 it lived in three: skills.js tiles under "Egy ember
   csinálja", ai.js under "Amit a gép elvégez", and pricing.js under "Árak" —
   so the same booking system was a capability in one section, an AI-adjacent
   automation in another and a price tier in a third, and a visitor had to
   assemble the offer themselves. Everything that sells is here now, grouped
   the way a buyer arrives: "I need a site", "I need to take bookings or
   money", "I need my own system", "I need someone to keep it running".

   The copy of every offer that existed before this file was carried over
   word for word from pricing.js and ai.js; the reasoning behind those
   figures (repricing on 2026-08-17, the 16 000 Ft/hour the floors derive
   from, why the audit is flat) is in that history and was not re-litigated.
   New offers were priced on 2026-09-24 at Máté's direction.

   Trimmed on 2026-10-13, at Máté's direction, to the offers with something
   behind them: seventeen cards, half of them marked "never delivered", read
   as a shotgun rather than a specialist (PRODUCT.md: show less rather than
   imitate evidence). The cut offers live in git history. The daily menu was
   split from ordering the same day, at 350 000, so a buffet that only wants
   the menu board is not quoted the ordering system.

   Widened again on 2026-11-09, at Máté's direction, to sixteen: offers a
   demo from the 2026-10-20 batch now stands behind (quote builder, direct
   booking, repair intake, reminders, multi-page site, product picker), plus
   the Google listing and accessibility work. The webshop, chatbot, voice
   assistant, automation and custom system stay cut: still nothing behind
   them. New prices from the same 16 000 Ft/hour.

   `isNew` means no paying client has bought this kind of work yet. It is
   shown on the card, and the section states once per group what it means —
   the same honesty the AI section used to carry, applied wherever it is
   true rather than only where it was first written. Since 2026-11-09 an
   offer can be new and demoed at once: the demo is my own project, not
   client work, and the group note says so. */

/* Floors other files quote in prose (faq.js). Named by role, not position,
   so inserting an offer cannot silently move one. */
/* Repriced 2026-12-03 at Máté's direction, from a market check (booking
   sites 300–350k in Hungary, rented booking tools 4–12k a month): booking
   690k → 290k, with a 149k + monthly option on a 12-month contract, so the
   first yes is easy and the income is monthly. Ordering and room booking
   are bigger builds and got their own 490k. Same day, the four lighter
   custom items were cut to market (menu and reminders 149k, vouchers 190k,
   room booking 290k): rented tools sell them for a few thousand a month.
   Later the same day a per-item check cut the rest too: ordering, repair
   intake and the product picker 290k, the estimator 190k (Resopsy ~21k/hó,
   MSS 9 500/hó, Airen calculator 49 900). Only the "Egyedi rendszer"
   package keeps the 490k floor. */
export const TIER_FLOORS = {
  intro: 240000,
  booking: 290000,
  order: 490000,
}

export const BOOKING_SPLIT = { upfrontHuf: 149000, monthlyHuf: 14900, months: 12 }

// Booking added to a site the client already has (2026-12-03 market check: rented tools embed for
// 0–4 900 Ft/hó, so 149k + 14 900 lost; Máté went with 89k + 9 900).
export const EXISTING_SITE = { upfrontHuf: 89000, monthlyHuf: 9900, months: 12 }

/* The cheapest monthly plan, which the FAQ and the knowledge file quote. */
export const RETAINER_HUF = 9900

export const RETAINER = {
  hu: `Karbantartás, ha kéred: ${forint(RETAINER_HUF)}/hó-tól: frissítések, biztonsági mentés, leállásfigyelés és havonta egy apró módosítás. Foglalási rendszerrel ${forint(BOOKING_SPLIT.monthlyHuf)}/hó, ebben az emlékeztetők és az értékeléskérés is benne vannak. Önálló karbantartásnál nincs hűségidő, hónapra felmondható.`,
  en: `Upkeep if you want it: from ${priceEn(RETAINER_HUF)} a month: updates, backups, downtime monitoring and one small change each month. With a booking system ${priceEn(BOOKING_SPLIT.monthlyHuf)} a month, reminders and review requests included. Upkeep on its own has no minimum term and is cancellable monthly.`,
}

export const LABELS = {
  from: (huf) => ({ hu: `${forint(huf)}-tól`, en: `from ${priceEn(huf)}` }),
  flat: (huf) => ({ hu: forint(huf), en: priceEn(huf) }),
  month: (huf) => ({ hu: `${forint(huf)}/hó-tól`, en: `from ${priceEn(huf)} a month` }),
  process: (huf) => ({ hu: `${forint(huf)}-tól / folyamat`, en: `from ${priceEn(huf)}, per process` }),
}

export const priceLabel = (service) => LABELS[service.priceUnit ?? 'from'](service.priceHuf)

/* Launch offer, 2026-09-24, at Máté's direction: 20% off for the first five
   clients.

   The struck-through figure is the list price the page has published all
   along, never an invented one: a reference price nobody was ever charged
   is misleading pricing under Hungarian consumer-protection law, and it is
   the opposite of what this site sells. The offer ends on its own terms —
   a count, not "for a limited time" forever.

   slotsLeft is maintained by hand: when a discounted order is signed,
   lower it by one. At 0 the offer disappears everywhere and the list
   prices stand alone. One-off projects only; monthly upkeep is not
   discounted, because it would stay discounted for as long as it runs.

   Ended 2026-10-13 at Máté's direction: the first client pays list price,
   so the page quotes list price too. */
export const LAUNCH_OFFER = {
  percent: 20,
  slots: 5,
  slotsLeft: 0,
}

export const offerActive = () => LAUNCH_OFFER.slotsLeft > 0

export const isDiscounted = (service) => offerActive() && (service.priceUnit ?? 'from') !== 'month'

/* Rounded down to the next 1 000 Ft, so the discount is never smaller than
   the percentage says. */
export const saleHuf = (huf) => Math.floor((huf * (100 - LAUNCH_OFFER.percent)) / 100 / 1000) * 1000

export const salePriceLabel = (service) => LABELS[service.priceUnit ?? 'from'](saleHuf(service.priceHuf))

export const LAUNCH_NOTE = {
  hu: `Indulási kedvezmény: −${LAUNCH_OFFER.percent}% minden egyszeri projektre, az első ${LAUNCH_OFFER.slots} megrendelőnek. Még ${LAUNCH_OFFER.slotsLeft} hely szabad. Utána a lista ár érvényes.`,
  en: `Launch offer: ${LAUNCH_OFFER.percent}% off every one-off project for the first ${LAUNCH_OFFER.slots} clients. ${LAUNCH_OFFER.slotsLeft} places left. After that the list price applies.`,
}

export const SERVICE_GROUPS = [
  /* Packages, not a catalogue (2026-12-03, Máté: "try to do simple packages, we might not even need a
     calculator"; "legyen -tól, és majd abból számolunk"). Every price is a starting price; the written
     quote is worked out from it with calculator.js, which OS/quotes/ajanlat.mjs still imports. The old
     one-off offers that had a demo live on under Egyedi rendszerek, all from the same floor; the rest
     (cégoldal, Google-profil, akadálymentesítés, többnyelvű, domain, felújítás, értékelés, átvilágítás)
     are in git history: the packages cover them or the booking plan runs them. */
  {
    id: 'csomagok',
    title: { hu: 'Csomagok', en: 'Packages' },
    intro: {
      hu: 'Három csomag, és egy kiegészítés annak, akinek már van oldala. Induló árak: a végleges árat a funkciók alapján, írásban számoljuk ki.',
      en: 'Three packages, plus an add-on for anyone who already has a site. Starting prices: the final one is worked out from the features, in writing.',
    },
    showAll: true,
    items: [
      {
        id: 'bemutatkozo',
        name: { hu: 'Weboldal', en: 'Website' },
        problem: {
          hu: 'Egy oldal, ami telefonon azonnal betölt, megmondja, mit csinálsz és hol, és egy koppintással hívható.',
          en: 'One page that loads instantly on a phone, says what you do and where, and can be called with one tap.',
        },
        forWho: {
          hu: 'Annak, akinek rendes online megjelenés kell, de nincs mögötte bonyolult üzleti logika.',
          en: 'For anyone who needs a proper presence online, without complicated business logic behind it.',
        },
        includes: [
          { hu: 'Egyedi megjelenés, mobilon is', en: 'A design of your own, on a phone too' },
          { hu: 'Kapcsolatfelvétel, ami a postafiókodba jön', en: 'An enquiry form that lands in your inbox' },
          { hu: 'Alap keresőoptimalizálás, Google-cégprofil összekötve', en: 'The search basics, your Google profile linked' },
          { hu: 'Domain, tárhely és SSL beállítva, élesítés és átadás', en: 'Domain, hosting and SSL set up, put live and handed over' },
        ],
        priceHuf: TIER_FLOORS.intro,
        timeline: { hu: 'Átadás jellemzően 1-2 hét', en: 'Delivered in 1-2 weeks, typically' },
        demo: 'https://demo-bemutatkozo.vercel.app',
        proof: {
          hu: 'A bemutató oldal mobilon Lighthouse-ban 99 / 100 / 100 / 100.',
          en: 'The demo page scores 99 / 100 / 100 / 100 in mobile Lighthouse.',
        },
      },
      {
        id: 'idopontfoglalo',
        name: { hu: 'Foglalós weboldal', en: 'Website with booking' },
        problem: {
          hu: 'A weboldal, amin a vendég maga választ szolgáltatást és szabad időpontot, emlékeztetőt kap, te pedig egy listában látod, ki jön és mikor.',
          en: 'The website where customers pick a service and a free slot themselves and get a reminder, and you see who is coming and when in one list.',
        },
        forWho: {
          hu: 'Annak, aki a telefonálgatást, az üzenetváltást és a kézi időpont-felvételt szeretné kiváltani.',
          en: 'For anyone who wants to stop taking bookings by phone, by message, and by hand.',
        },
        includes: [
          { hu: 'Minden, ami a weboldal csomagban, plusz online foglalás adminnal', en: 'Everything in the website package, plus online booking with an admin' },
          { hu: 'Emlékeztető a látogatás előtt, értékeléskérés utána', en: 'A reminder before the visit, a review request after it' },
          { hu: 'Kapacitás- és időpontkezelés, hogy ne legyen ütközés', en: 'Capacity and slot handling, so nothing collides' },
          {
            hu: `Vagy ${forint(BOOKING_SPLIT.upfrontHuf)} + ${forint(BOOKING_SPLIT.monthlyHuf)}/hó, ${BOOKING_SPLIT.months} hónapos szerződéssel, a foglalási csomaggal együtt`,
            en: `Or ${priceEn(BOOKING_SPLIT.upfrontHuf)} plus ${priceEn(BOOKING_SPLIT.monthlyHuf)} a month on a ${BOOKING_SPLIT.months}-month contract, booking plan included`,
          },
        ],
        priceHuf: TIER_FLOORS.booking,
        timeline: { hu: 'Átadás jellemzően 3-6 hét', en: 'Delivered in 3-6 weeks, typically' },
        demo: 'https://demo-idopontfoglalo.vercel.app',
        proof: {
          hu: 'A bemutatóban a szabad sávot mentéskor újraszámolja, így két vendég nem kaphatja meg ugyanazt az időpontot.',
          en: 'In the demo the free slot is recomputed at the moment of saving, so two customers cannot get the same time.',
        },
      },
      {
        id: 'foglalo-meglevo',
        name: { hu: 'Foglaló a meglévő oldalra', en: 'Booking for the site you have' },
        problem: {
          hu: 'Van már weboldalad, csak a foglalás hiányzik róla. Beépítem, és a vendég ott foglal, ahol most is keres.',
          en: 'You already have a site and only booking is missing. I add it, and customers book where they already look.',
        },
        forWho: {
          hu: 'Annak, akinek jó az oldala, de az időpontokat ma telefonon és üzenetben egyezteti.',
          en: 'For anyone whose site is fine but who still books by phone and message today.',
        },
        includes: [
          { hu: 'Online időpontfoglalás a meglévő oldalba építve', en: 'Online booking built into your existing site' },
          { hu: 'Emlékeztető a látogatás előtt, értékeléskérés utána', en: 'A reminder before the visit, a review request after it' },
          {
            hu: `Utána ${forint(EXISTING_SITE.monthlyHuf)}/hó, ${EXISTING_SITE.months} hónapig: a foglaló futtatása, emlékeztetők, értékeléskérés`,
            en: `Then ${priceEn(EXISTING_SITE.monthlyHuf)} a month for ${EXISTING_SITE.months} months: running the booking, reminders, review requests`,
          },
        ],
        priceHuf: EXISTING_SITE.upfrontHuf,
        timeline: { hu: 'Átadás jellemzően 1-2 hét', en: 'Delivered in 1-2 weeks, typically' },
        demo: 'https://demo-idopontfoglalo.vercel.app',
        isNew: true,
      },
      {
        id: 'egyedi',
        name: { hu: 'Egyedi rendszer', en: 'A system of your own' },
        problem: {
          hu: 'Ha a foglalásnál több kell: rendelés, utalvány, árkalkulátor, szervizfelvétel vagy termékkatalógus saját adminnal.',
          en: 'When you need more than booking: orders, vouchers, a price estimator, repair intake or a product catalogue with your own admin.',
        },
        forWho: {
          hu: 'Annak, akinek a szabályai nem férnek bele egy dobozos megoldásba. Példák élő demóval az Egyedi rendszerek fülön.',
          en: 'For anyone whose rules do not fit an off-the-shelf tool. Examples with live demos under Custom systems.',
        },
        includes: [
          { hu: 'Minden, ami a weboldal csomagban', en: 'Everything in the website package' },
          { hu: 'A te folyamatodra épített funkció, saját adminfelülettel', en: 'A feature built around your process, with your own admin' },
          { hu: 'Fix ár írásban, a funkciók alapján számolva', en: 'A fixed price in writing, worked out from the features' },
        ],
        priceHuf: TIER_FLOORS.order,
        timeline: { hu: 'Átadás jellemzően 3-6 hét', en: 'Delivered in 3-6 weeks, typically' },
      },
    ],
  },
  {
    id: 'havidijak',
    title: { hu: 'Havidíjak', en: 'Monthly plans' },
    intro: {
      hu: 'Ha azt szeretnéd, hogy az átadás után is legyen, aki figyel az oldalra, és a foglalás, az emlékeztető és az értékeléskérés maguktól menjenek.',
      en: 'When you want someone still looking after the site after handover, and booking, reminders and review requests to run by themselves.',
    },
    showAll: true,
    items: [
      {
        id: 'uzemeltetes-alap',
        name: { hu: 'Alap karbantartás', en: 'Basic upkeep' },
        problem: {
          hu: 'Frissítések, mentés és leállásfigyelés egy csendes oldalnak, amin ritkán kell változtatni.',
          en: 'Updates, backups and downtime monitoring for a quiet site that rarely needs changing.',
        },
        forWho: {
          hu: 'Bemutatkozó oldalnak, ahol havonta alig van mit módosítani. Nincs hűségidő, hónapra felmondható.',
          en: 'For an introductory site with little to change month to month. No minimum term, cancellable monthly.',
        },
        includes: [
          { hu: 'Frissítések és heti biztonsági mentés', en: 'Updates and weekly backups' },
          { hu: 'Leállásfigyelés', en: 'Downtime monitoring' },
          { hu: 'Havonta egy apró módosítás: szöveg, kép vagy nyitvatartás', en: 'One small change a month: text, a photo or opening hours' },
        ],
        priceHuf: RETAINER_HUF,
        priceUnit: 'month',
        upkeep: true,
        timeline: { hu: 'Hibára 2 munkanapon belül reagálok', en: 'I respond to a fault within 2 working days' },
      },
      {
        id: 'uzemeltetes',
        name: { hu: 'Foglalási csomag', en: 'Booking plan' },
        problem: {
          hu: 'A foglalási rendszer fut, az emlékeztetők és az értékeléskérések maguktól mennek ki, és ha valami leáll, én veszem észre, nem te.',
          en: 'The booking system keeps running, reminders and review requests go out by themselves, and if anything goes down I notice rather than you.',
        },
        forWho: {
          hu: 'Annak, akinek foglalási rendszere van, és nem akar a működésével foglalkozni.',
          en: 'For anyone with a booking system who would rather not think about keeping it running.',
        },
        includes: [
          { hu: 'Minden, ami az alap karbantartásban, napi mentéssel', en: 'Everything in basic upkeep, with daily backups' },
          { hu: 'Emlékeztető az időpont előtt, értékeléskérés utána', en: 'A reminder before the visit, a review request after it' },
          { hu: 'Havi rövid jelentés: foglalások, értékelések', en: 'A short monthly report: bookings and reviews' },
        ],
        priceHuf: BOOKING_SPLIT.monthlyHuf,
        priceUnit: 'month',
        upkeep: true,
        timeline: { hu: 'Hibára egy munkanapon belül reagálok', en: 'I respond to a fault within one working day' },
      },
      {
        id: 'uzemeltetes-plusz',
        name: { hu: 'Növekedési csomag', en: 'Growth plan' },
        problem: {
          hu: 'Az oldal nem csak fut, hanem hónapról hónapra többen találnak rád a Google-ben és a térképen.',
          en: 'The site does not just run: month by month more people find you on Google and on the map.',
        },
        forWho: {
          hu: 'Annak, aki több új vendéget szeretne, és nincs ideje a Google-profiljával foglalkozni.',
          en: 'For anyone who wants more new customers and has no time to look after their Google profile.',
        },
        includes: [
          { hu: 'Minden, ami a foglalási csomagban', en: 'Everything in the booking plan' },
          { hu: 'Havi két bejegyzés a Google-cégprofilodon', en: 'Two posts a month on your Google Business Profile' },
          { hu: 'Negyedévente egy új helyi aloldal (település vagy szolgáltatás)', en: 'A new local page every quarter (a town or a service)' },
        ],
        priceHuf: 24900,
        priceUnit: 'month',
        upkeep: true,
        isNew: true,
        timeline: { hu: 'Hibára egy munkanapon belül reagálok', en: 'I respond to a fault within one working day' },
      },
      {
        id: 'asszisztens',
        name: { hu: 'Online asszisztens', en: 'Online assistant' },
        problem: {
          hu: 'A látogató a weboldaladon kérdez, és azonnal választ kap az áraidról, a szabad időpontokról és a nyitvatartásról, éjjel is. Amit nem tud biztosan, azt továbbítja neked, nem talál ki semmit.',
          en: 'Visitors ask on your site and get an answer straight away about your prices, free slots and opening hours, at night too. Anything it is not sure of goes to you; it makes nothing up.',
        },
        forWho: {
          hu: 'Szalonnak, szerviznek, kozmetikának: ahol a „mennyibe kerül?” és a „van még hely?” kérdések viszik el a napot.',
          en: 'For salons, repair shops and beauticians, where "how much is it?" and "any slots left?" eat up the day.',
        },
        includes: [
          { hu: 'Válasz a te áraidból, nyitvatartásodból és szabad időpontjaidból', en: 'Answers from your own prices, hours and free slots' },
          { hu: 'Foglalás a beszélgetésből', en: 'Booking straight from the conversation' },
          { hu: 'Amit nem tud, továbbítja neked', en: 'What it does not know, it passes to you' },
          { hu: 'Az adatait havonta frissítem', en: 'I keep its facts up to date every month' },
        ],
        priceHuf: 19900,
        priceUnit: 'month',
        timeline: { hu: 'Beállítás jellemzően 1 hét', en: 'Set up in a week, typically' },
        demo: 'https://demo-kutyakozmetika.vercel.app',
        isNew: true,
        proof: {
          hu: 'A bemutatóban a kutya súlyából kiszámolja az árat, és a beszélgetésből foglal.',
          en: 'In the demo it works the price out from the dog\'s weight and books from the conversation.',
        },
      },
    ],
  },
  {
    id: 'egyedi',
    title: { hu: 'Egyedi rendszerek', en: 'Custom systems' },
    intro: {
      hu: 'Ha a foglalásnál több kell. Mindegyikhez van élő demó; az induló ár a funkciótól függ.',
      en: 'When you need more than booking. Each has a live demo; the starting price depends on the feature.',
    },
    items: [
      {
        id: 'rendeles',
        name: { hu: 'Rendelésfelvétel', en: 'Taking orders online' },
        problem: {
          hu: 'A napi menü mellé a rendelés is a weboldaladon érkezik be, nem telefonon és Messengeren szétszórva.',
          en: 'Beyond the daily menu, orders come in on your site too, rather than scattered across phone calls and Messenger.',
        },
        forWho: {
          hu: 'Büfének, étteremnek, cukrászdának, ahol a telefonos rendelés már elviszi a napot.',
          en: 'For a buffet, restaurant or bakery where phone orders already eat up the day.',
        },
        includes: [
          { hu: 'Minden, ami a napi menüben', en: 'Everything in the daily menu' },
          { hu: 'Rendelésfelvétel vagy előrendelés', en: 'Orders or pre-orders taken online' },
          { hu: 'Értesítés minden új rendelésről', en: 'A notification for every new order' },
          { hu: 'Rendelési lista, amit te kezelsz', en: 'An order list you run yourself' },
        ],
        priceHuf: 290000,
        timeline: { hu: 'Átadás jellemzően 3-6 hét', en: 'Delivered in 3-6 weeks, typically' },
        demo: 'https://demo-napi-menu.vercel.app',
        proof: {
          hu: 'A bemutatóban átvételi időt csak annyira előre ad, amennyi a konyhának kell, és a pult nézetben látod a blokkot.',
          en: 'In the demo, pickup times start only as early as the kitchen needs, and the counter view shows the slip.',
        },
      },
      {
        id: 'napi-menu',
        name: { hu: 'Napi menü a weboldalon', en: 'A daily menu on your site' },
        problem: {
          hu: 'A mai menü és az árak a weboldaladon, nem egy lefotózott papírlapon. Reggel telefonról beírod, és a vendég már látja.',
          en: 'Today\'s menu and prices on your site rather than on a photographed sheet of paper. You type it in from your phone in the morning, and guests see it straight away.',
        },
        forWho: {
          hu: 'Büfének, étteremnek, ahol naponta változik a kínálat, de a rendelés továbbra is telefonon vagy helyben megy.',
          en: 'For a buffet or restaurant whose offer changes daily, where orders still come by phone or at the counter.',
        },
        includes: [
          { hu: 'Mai és heti menü, amit te szerkesztesz', en: 'Today\'s and this week\'s menu, edited by you' },
          { hu: 'Szerkesztés telefonról, jelszóval', en: 'Edited from your phone, behind a password' },
          { hu: 'Nyitvatartás és elérhetőség ugyanott', en: 'Opening hours and contact details on the same page' },
        ],
        priceHuf: 149000,
        timeline: { hu: 'Átadás jellemzően 1-2 hét', en: 'Delivered in 1-2 weeks, typically' },
        demo: 'https://demo-napi-menu.vercel.app',
      },
      {
        id: 'utalvany',
        name: { hu: 'Online ajándékutalvány', en: 'Online gift vouchers' },
        problem: {
          hu: 'Az ajándékutalványt a vevő este, a kanapéról veszi meg kártyával, és azonnal megkapja e-mailben, te pedig egy kattintással ellenőrzöd beváltáskor.',
          en: 'Customers buy a gift voucher from the sofa at night by card and get it by e-mail at once, and you check it with one click when it is redeemed.',
        },
        forWho: {
          hu: 'Masszázsszalonnak, kozmetikának, étteremnek, élményszolgáltatónak: ahol az utalvány ma papíron, kézzel vagy sehogy sem megy.',
          en: 'For massage salons, beauticians, restaurants and experience providers, where vouchers today are paper, handwritten, or not offered at all.',
        },
        includes: [
          { hu: 'Vásárlás online, bankkártyás fizetéssel (Barion vagy Stripe)', en: 'Bought online, paid by card (Barion or Stripe)' },
          { hu: 'Egyedi kódos utalvány PDF-ben, e-mailben', en: 'A voucher with its own code, as a PDF by e-mail' },
          { hu: 'Beváltás ellenőrzése, hogy egy kód csak egyszer menjen át', en: 'Redemption checks, so each code goes through only once' },
          { hu: 'Lista az eladott és beváltott utalványokról', en: 'A list of vouchers sold and redeemed' },
        ],
        proof: {
          hu: 'A masszázs-bemutatóban az utalvány percre szól, és a beírt név és üzenet azonnal megjelenik a kártyán.',
          en: 'In the massage demo the voucher is for minutes, and the name and note appear on the card as you type.',
        },
        demo: 'https://demo-masszazs.vercel.app',
        priceHuf: 190000,
        timeline: { hu: 'Átadás jellemzően 3-5 hét', en: 'Delivered in 3-5 weeks, typically' },
        isNew: true,
      },
      {
        id: 'szervizfelvetel',
        name: { hu: 'Hibabejelentő és szervizfelvétel', en: 'Fault reports and repair intake' },
        problem: {
          hu: 'Az ügyfél a weboldalon megmutatja, mi a baj, látja a várható árat és határidőt, és munkalapszámmal követi a javítást, ahelyett hogy naponta telefonálna.',
          en: 'Customers show what is wrong on your site, see the likely price and deadline, and follow the repair by job number instead of calling every day.',
        },
        forWho: {
          hu: 'Telefon-, számítógép-, kerékpár- vagy autószerviznek, ahol a „kész már?” hívások viszik el a napot.',
          en: 'For a phone, computer, bike or car repair shop where "is it ready yet?" calls eat up the day.',
        },
        includes: [
          { hu: 'Hibabejelentés a weboldalon', en: 'Fault reports on your site' },
          { hu: 'Várható ár és határidő a hiba típusa szerint', en: 'Likely price and deadline by type of fault' },
          { hu: 'Javítás követése munkalapszámmal', en: 'Repairs tracked by job number' },
          { hu: 'Munkalista, amit te kezelsz', en: 'A job list you run yourself' },
        ],
        priceHuf: 290000,
        timeline: { hu: 'Átadás jellemzően 3-5 hét', en: 'Delivered in 3-5 weeks, typically' },
        demo: 'https://demo-javito.vercel.app',
        isNew: true,
        proof: {
          hu: 'A bemutatóban a szétszedett telefon hibás rétegére bökve ott látszik az ár és a határidő.',
          en: 'In the demo, tapping the faulty layer of a phone taken apart shows the price and the deadline.',
        },
      },
      {
        id: 'arkalkulator',
        name: { hu: 'Árkalkulátor, árajánlat-készítő', en: 'Price estimator, quote builder' },
        problem: {
          hu: 'A látogató a weboldaladon megtudja, nagyjából mennyibe kerül és meddig tart, mielőtt felhív, te pedig kész igénnyel kapod meg az érdeklődést.',
          en: 'Visitors find out roughly what it costs and how long it takes on your site before they call, and the enquiry reaches you with the details already filled in.',
        },
        forWho: {
          hu: 'Annak, akit naponta hívnak azzal, hogy „mennyibe kerülne”, és a hívások fele ott el is akad.',
          en: 'For anyone who gets "how much would it be?" calls every day, half of which go nowhere.',
        },
        includes: [
          { hu: 'Kalkulátor a te áraiddal és szabályaiddal', en: 'A calculator with your prices and your rules' },
          { hu: 'Árajánlatkérés a kiválasztott tételekkel', en: 'A quote request with the chosen items attached' },
          { hu: 'Az árakat később te is módosíthatod', en: 'Prices you can change later yourself' },
        ],
        priceHuf: 190000,
        timeline: { hu: 'Átadás jellemzően 2-4 hét', en: 'Delivered in 2-4 weeks, typically' },
        demo: 'https://demo-ugyved.vercel.app',
        isNew: true,
        proof: {
          hu: 'A bemutató ügyvédi irodában ügytípusonként előre látszik a várható díj és időtartam.',
          en: 'In the law office demo the expected fee and duration show up front for each case type.',
        },
      },
      {
        id: 'termekvalaszto',
        name: { hu: 'Termék- és ajándékválasztó', en: 'Product and gift picker' },
        problem: {
          hu: 'A vásárló pár kérdés alapján a te készletedből kap ajánlatot, és félreteteti, amit kiválasztott. Nem webshop: a fizetés és az átvétel nálad történik.',
          en: 'Shoppers answer a few questions, get picks from your own stock, and have them put aside for collection. Not a webshop: payment and pickup happen in your shop.',
        },
        forWho: {
          hu: 'Ajándékboltnak, virágboltnak, kisboltnak, ahol a vásárló tanácsot kér, de a teljes webshop túl nagy falat.',
          en: 'For a gift shop, florist or small shop where customers ask for advice but a full webshop would be too much.',
        },
        includes: [
          { hu: 'Választó a te termékeiddel', en: 'A picker built on your products' },
          { hu: 'Félretétel kérése, értesítés neked', en: 'Put-aside requests, with a notification to you' },
          { hu: 'Készlet, amit te frissítesz', en: 'Stock you keep up to date yourself' },
        ],
        priceHuf: 290000,
        timeline: { hu: 'Átadás jellemzően 3-5 hét', en: 'Delivered in 3-5 weeks, typically' },
        demo: 'https://demo-ajandekbolt.vercel.app',
        isNew: true,
        proof: {
          hu: 'A bemutatóban az ajándékkereső a készletből ajánl, és a bolt félreteszi.',
          en: 'In the demo the gift finder recommends from stock and the shop puts it aside.',
        },
      },
      {
        id: 'szallasfoglalo',
        name: { hu: 'Közvetlen szállásfoglalás', en: 'Direct booking for your rooms' },
        problem: {
          hu: 'A vendég a saját oldaladon látja a szabad szobákat és a végösszeget, és ott is foglal, nem egy portálon, ami minden foglalásból jutalékot visz.',
          en: 'Guests see the free rooms and the full price on your own site and book there, not on a portal that takes a commission on every stay.',
        },
        forWho: {
          hu: 'Vendégháznak, panziónak, apartmannak, amelyik a foglalásai nagy részét ma portálon keresztül kapja.',
          en: 'For a guesthouse, B&B or apartment that gets most of its bookings through a portal today.',
        },
        includes: [
          { hu: 'Szabad szobák a kiválasztott napokra', en: 'Free rooms for the chosen dates' },
          { hu: 'Végösszeg idegenforgalmi adóval együtt', en: 'The full price, tourist tax included' },
          { hu: 'Foglalási lista és e-mail értesítés', en: 'A booking list and an e-mail for each booking' },
          { hu: 'Ha ugyanaz a szoba portálon is fent van, a dupla foglalást kézzel kell kizárni, ezt előre megbeszéljük', en: 'If the same room is also on a portal, double bookings need ruling out by hand, and we agree how up front' },
        ],
        priceHuf: 290000,
        timeline: { hu: 'Átadás jellemzően 3-6 hét', en: 'Delivered in 3-6 weeks, typically' },
        demo: 'https://demo-szallas.vercel.app',
        isNew: true,
        proof: {
          hu: 'A bemutatóban egymás mellett látszik, mennyivel olcsóbb közvetlenül foglalni, mint portálon.',
          en: 'The demo shows side by side how much cheaper it is to book direct than through a portal.',
        },
      },
      {
        id: 'emlekezteto',
        name: { hu: 'Automatikus emlékeztető', en: 'Automatic reminders' },
        problem: {
          hu: 'Az ügyfél magától kap értesítést, amikor esedékes a következő oltás, vizsgálat vagy szerviz, így visszajön, és nem neked kell észben tartanod.',
          en: 'Clients get a reminder by themselves when the next vaccination, check-up or service is due, so they come back without you having to remember.',
        },
        forWho: {
          hu: 'Állatorvosnak, optikának, autószerviznek, fodrásznak: bárkinek, akihez az ügyfél rendszeresen visszatér.',
          en: 'For a vet, optician, garage or hairdresser: anyone whose clients come back on a schedule.',
        },
        includes: [
          { hu: 'Esedékesség a te szabályaid szerint', en: 'Due dates by your own rules' },
          { hu: 'E-mail emlékeztető automatikusan', en: 'E-mail reminders, automatically' },
          { hu: 'SMS is kérhető; az üzenetek díját a szolgáltató számlázza', en: 'SMS on request; the texts are billed by the provider' },
        ],
        priceHuf: 149000,
        timeline: { hu: 'Átadás jellemzően 2-4 hét', en: 'Delivered in 2-4 weeks, typically' },
        demo: 'https://demo-allatorvos.vercel.app',
        isNew: true,
        proof: {
          hu: 'A bemutatóban a teljes oltási naptár a születési dátumból számol.',
          en: 'In the demo the whole vaccination calendar is worked out from the date of birth.',
        },
      },
    ],
  },
]

export const ALL_SERVICES = SERVICE_GROUPS.flatMap((g) => g.items.map((s) => ({ ...s, group: g.id })))
