import { forint, priceEn } from './fx.js'
import { TIER_FLOORS, RETAINER_HUF, BOOKING_SPLIT, EXISTING_SITE } from './services.js'

/* The objections an SME actually raises before hiring.
   Moved out of Faq.jsx so the knowledge generator can read the same answers
   the page shows — one source, so the bot and the page cannot disagree. */
export const FAQ_QUESTIONS = [
  {
    q: { hu: 'Mennyibe kerül egy weboldal?', en: 'What does a website cost?' },
    /* "belső rendszer" was retired from pricing.js because no internal system
       has been built for anyone, so quoting one is a seven-figure price for a
       category never delivered. The FAQ went on saying it — the claim survived
       in the one file that feeds both the page and the chatbot.

       The figures are built from forint amounts rather than typed into the
       sentence, for the same reason. faq.test.js still reads the numbers back
       out of pricing.js and fails if the two disagree, so a price moved there
       and forgotten here is caught rather than published. */
    a: {
      /* Figures come from TIER_FLOORS rather than being typed here. This
         sentence has now gone stale twice against the tiers it quotes — and it
         is the worst place on the site for that, because prerender.mjs feeds
         these answers into the FAQPage structured data, which is the copy
         Google reproduces in a search result. A visitor could be quoted one
         price by the listing and another by the page. */
      hu: `Három csomag van: weboldal ${forint(TIER_FLOORS.intro)}-tól, foglalós weboldal ${forint(TIER_FLOORS.booking)}-tól (vagy ${forint(BOOKING_SPLIT.upfrontHuf)} + ${forint(BOOKING_SPLIT.monthlyHuf)}/hó, ${BOOKING_SPLIT.months} hónapos szerződéssel), egyedi rendszer ${forint(TIER_FLOORS.order)}-tól. Ha már van oldalad, a foglalót ${forint(EXISTING_SITE.upfrontHuf)} + ${forint(EXISTING_SITE.monthlyHuf)}/hó-tól építem be. Ha Google-cégprofilja sincs még, a bemutatkozó oldal a profil beállításával együtt ${forint(TIER_FLOORS.intro + 60000)}-tól. Nagyobb, egyedi rendszernél az ár a terjedelemtől függ; az első egyeztetés után írásban adom meg. Ezek indulóárak: a végleges árat a funkciók és a projekt összetettsége alapján, a munka megkezdése előtt rögzítjük, írásban és tételesen.`,
      en: `There are three packages: a website from ${priceEn(TIER_FLOORS.intro)}, a website with booking from ${priceEn(TIER_FLOORS.booking)} (or ${priceEn(BOOKING_SPLIT.upfrontHuf)} plus ${priceEn(BOOKING_SPLIT.monthlyHuf)} a month on a ${BOOKING_SPLIT.months}-month contract), and a system of your own from ${priceEn(TIER_FLOORS.order)}. If you already have a site, I add booking to it from ${priceEn(EXISTING_SITE.upfrontHuf)} plus ${priceEn(EXISTING_SITE.monthlyHuf)} a month. With no Google profile yet, the introductory site plus setting the profile up starts at ${priceEn(TIER_FLOORS.intro + 60000)}. For a bigger system of your own the price depends on the scope; I put it in writing after the first call. Those are starting prices: the final one is set from the features and the complexity of the project, in writing and itemised, before any work begins.`,
    },
  },
  {
    q: { hu: 'Mi kerül még pénzbe a fejlesztésen túl?', en: 'What costs money besides the build itself?' },
    a: {
      /* Closing sentence dropped: "Az ajánlatban ezt előre tételesen leírom" is
         now word for word what the pricing section's intro says, two sections
         up the page. */
      hu: 'A domain és a tárhely éves díja: egy kisvállalkozói oldalnál jellemzően évi 15-30 000 Ft. Ezek nem nálam futnak, hanem a te nevedre regisztráljuk, így pontosan látod, mit fizetsz és kinek. Ezen felül csak akkor van további költség, ha kérsz karbantartást vagy új funkciót.',
      en: 'The yearly domain and hosting fees: typically 15-30 000 Ft a year for a small business site. Those do not run through me, they are registered in your name, so you can see exactly what you pay and to whom. Beyond that there is no further cost unless you ask for maintenance or a new feature.',
    },
  },
  {
    q: { hu: 'WordPress vagy egyedi fejlesztés legyen?', en: 'WordPress or a custom build?' },
    a: {
      hu: 'Attól függ, mit csinál az oldal. Ha bemutatkozásról és néhány aloldalról van szó, egy kész rendszer olcsóbb és gyorsabb, ilyenkor nincs értelme egyedit építeni. Ha viszont foglalni, rendelni vagy belső folyamatot kezelni kell, ott a kész bővítmények általában vagy nem azt tudják, ami kell, vagy havidíjasak. Az első egyeztetésen megmondom, melyik éri meg neked, akkor is, ha az a kevesebb munka nekem.',
      en: 'It depends what the site has to do. If it is an introduction and a few subpages, an off-the-shelf system is cheaper and quicker, and there is no sense building custom for that. If it has to take bookings or orders, or run a process inside the business, ready-made plugins usually either do not do quite what you need or charge monthly for it. I will tell you which is worth it at the first call, including when that is the smaller job for me.',
    },
  },
  {
    q: { hu: 'Mennyi idő alatt készül el?', en: 'How long does it take?' },
    a: {
      hu: 'Egy egyoldalas bemutatkozó jellemzően 1-2 hét, egy egyedi funkciókkal bíró webalkalmazás 3-6 hét. A pontos ütemezést az első egyeztetésen rögzítjük, és tartom is.',
      en: 'A one-page introductory site is typically 1-2 weeks; a web application with custom features, 3-6 weeks. We fix the exact schedule at the first call, and I keep to it.',
    },
  },
  {
    q: { hu: 'Mi történik, ha nem tetszik, amit csinálsz?', en: 'What if I do not like what you build?' },
    a: {
      /* Opening dropped: Protocol's second step already says "Nem a végén
         szembesülsz az eredménnyel: amíg alakul, olcsó változtatni rajta",
         which is this sentence and its reason. What is kept is the part only
         this answer makes — that the review rounds and the terms for stopping
         are written down. */
      hu: 'Az egyeztetési körök számát és a félbeszakadás feltételeit az ajánlatban rögzítjük, hogy egyikünket se érje meglepetés. Menet közben végig látod, hol tart, így a korrekció olcsó marad.',
      en: 'The number of review rounds and the terms for stopping are written into the quote, so neither of us gets a surprise. You see where it stands throughout, which is what keeps corrections cheap.',
    },
  },
  {
    q: { hu: 'Ki tartja karban az oldalt utána?', en: 'Who looks after the site afterwards?' },
    a: {
      hu: `Ahogy megbeszéljük. Az oldalt úgy építem, hogy a tartalmat magad is tudd kezelni, és az átadáskor megmutatom, hogyan. Ha inkább rám bíznád, a karbantartás ${forint(RETAINER_HUF)}/hó-tól: frissítések, biztonsági mentés, havonta egy apró módosítás, és ha leáll, én veszem észre, nem te. Foglalási rendszernél ${forint(BOOKING_SPLIT.monthlyHuf)}/hó, ebben az emlékeztetők és az értékeléskérés is benne vannak. Önálló karbantartásnál nincs hűségidő, hónapra felmondható.`,
      en: `Whatever we agree. I build it so you can handle the content yourself, and I show you how at handover. If you would rather leave it to me, upkeep starts at ${priceEn(RETAINER_HUF)} a month: updates, backups, one small change a month, and if it goes down I notice rather than you. With a booking system it is ${priceEn(BOOKING_SPLIT.monthlyHuf)} a month, reminders and review requests included. Upkeep on its own has no minimum term and is cancellable monthly.`,
    },
  },
  {
    q: { hu: 'Mobilon is jól fog működni?', en: 'Will it work properly on a phone?' },
    a: {
      /* The first two sentences said the same thing twice — "nem utólag
         ragasztom rá" and "ugyanolyan súllyal készül" are one claim — and
         mobile is already a feature line in pricing and a skill tile. What is
         left is the part nothing else on the page says: that this covers
         keyboard and screen-reader use, and why that is worth money. */
      hu: 'Igen. A mobil nézet ugyanolyan súllyal készül, mint az asztali, nem utólag ragasztva. Ide tartozik az is, hogy billentyűzettel és képernyőolvasóval is használható legyen: webshopoknál és bizonyos szolgáltatásoknál ez uniós előírás, máshol pedig több elérhető ügyfelet jelent.',
      en: 'Yes. The mobile view is built with the same weight as the desktop one, not bolted on afterwards. That includes being usable with a keyboard and a screen reader: for online shops and certain services that is an EU requirement, and everywhere else it simply means more customers who can reach you.',
    },
  },
  {
    q: { hu: 'Kié lesz a kód és a domain?', en: 'Who owns the code and the domain?' },
    a: {
      hu: 'A tiéd. A forráskódot átadom, a domaint és a tárhelyet a te nevedre regisztráljuk, így nem kerülsz függő helyzetbe, és bármikor tovább tudsz lépni máshoz.',
      en: 'Yours. I hand over the source code, and the domain and hosting are registered in your name, so you are not left dependent on me, and you can move to somebody else whenever you want.',
    },
  },
]
