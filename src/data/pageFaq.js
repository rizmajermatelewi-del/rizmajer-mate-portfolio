import { forint } from './fx.js'
import { TIER_FLOORS, RETAINER_HUF, BOOKING_SPLIT } from './services.js'

/* FAQ blocks of the Hungarian-only service pages, added 2026-12-17.
   One source for both the rendered questions and the FAQPage structured data
   (scripts/prerender.mjs), so the two cannot drift the way index.html's hand
   copy once did. Plain strings, not { hu, en } pairs: these pages have no
   English twin. Prices come from services.js, never typed in here. */
export const PAGE_FAQ = {
  '/google-cegprofil-beallitas': [
    {
      q: 'Mennyibe kerül a Google-cégprofil?',
      a: `A profil a Google-nél ingyenes. Ha weboldalt is készítek neked (${forint(TIER_FLOORS.intro)}-tól), a cégprofil beállítása és összekötése az oldallal benne van az árban.`,
    },
    {
      q: 'Miért nem látszik még a profilom a Térképen?',
      a: 'Mert nincs ellenőrizve. Amíg a Google nem ellenőrizte, hogy tényleg a tiéd a vállalkozás, a profil senkinek nem jelenik meg. Az ellenőrzés után jellemzően néhány nap, mire látható lesz.',
    },
    {
      q: 'Kell üzlethelyiség a cégprofilhoz?',
      a: 'Nem kell. Ha te mész ki az ügyfélhez (szerelő, autómentő, duguláselhárító), szolgáltatási területtel állítjuk be, és a címed rejtve marad. Csak online működő vállalkozás nem kaphat profilt.',
    },
    {
      q: 'Meg tudom csinálni magam is?',
      a: 'Igen, a Google felülete ingyenes és bárki számára elérhető. Velem akkor éri meg, ha azt szeretnéd, hogy a kategória, a szolgáltatási terület és a weboldal adatai elsőre pontosan egyezzenek, és ne neked kelljen kitalálnod, mit hova írj.',
    },
  ],
  '/weboldal-karbantartas': [
    {
      q: 'Van hűségidő?',
      a: `Az alap karbantartásnál (${forint(RETAINER_HUF)}/hó) nincs, hónapra felmondható. Ha a foglalós weboldalt részletben fizeted (${forint(BOOKING_SPLIT.upfrontHuf)} + ${forint(BOOKING_SPLIT.monthlyHuf)}/hó), az ${BOOKING_SPLIT.months} hónapos szerződés.`,
    },
    {
      q: 'Mi számít apró módosításnak?',
      a: 'Egy szöveg, egy kép vagy a nyitvatartás cseréje: amit pár perc alatt el lehet végezni. Egy új aloldal vagy új funkció nem ilyen, arra külön ajánlatot adok.',
    },
    {
      q: 'Kötelező karbantartást kérni?',
      a: 'Nem, a karbantartás választható. Az oldalt karbantartás nélkül is átadom.',
    },
    {
      q: 'Honnan tudod, ha leáll az oldal?',
      a: 'Egy automatikus figyelő óránként megnézi, hogy az oldal betölt-e. Ha nem, értesítést kapok, és jellemzően előbb tudok róla, mint te.',
    },
  ],
  '/weboldal-szakembereknek': [
    {
      q: 'Mennyibe kerül egy weboldal szakembernek?',
      a: `Egyedi weboldal ${forint(TIER_FLOORS.intro)}-tól, online időpontfoglalással ${forint(TIER_FLOORS.booking)}-tól. A végleges árat a funkciók alapján, írásban számoljuk ki.`,
    },
    {
      q: 'Mennyi idő alatt készül el?',
      a: 'Egy bemutatkozó weboldal jellemzően 1–2 hét alatt elkészül, ha a szövegekhez és a fotókhoz szükséges adatok megvannak.',
    },
    {
      q: 'Miért nem elég egy sablon?',
      a: 'Egy sablon is működhet, ha van időd beállítani. A szaki oldala attól lesz jó, hogy kimondja, mit vállalsz és hol, telefonon azonnal betölt, és egy koppintással hívható. Ezt egy sablon nem csinálja meg helyetted.',
    },
    {
      q: 'Kell saját fotó?',
      a: 'Jobb, ha van: a saját kocsid, a gépeid és a munkáid hitelesebbek bármilyen stockfotónál. Telefonnal készült képek is elegendők, átküldöd, én válogatom és igazítom.',
    },
  ],
}
