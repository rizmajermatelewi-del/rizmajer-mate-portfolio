/* Szemléltetés scenes on the service doors (2026-12-03, Máté chose this
   exception to DESIGN.md's "no fake product chrome" rule): a scene may only
   replay the flow of a LIVE demo the portfolio lists, is labelled
   "Szemléltetés", and links to that demo. Every step below is something that
   demo really does (checked against its source the same day); scenes.test.js
   holds the demo link to the project list. Keyed by door: packages, monthly
   plans, custom systems (Máté: "ahol lehet legyen szemléltetéses animok"). */
export const SCENES = {
  csomagok: {
    demo: 'https://demo-idopontfoglalo.vercel.app',
    from: { hu: 'a Szálka Fodrászat bemutatóból', en: 'from the Szalka Hair Salon demo' },
    stamp: { hu: 'Lefoglalva', en: 'Booked' },
    steps: [
      { when: { hu: '1. lépés', en: 'Step 1' }, title: { hu: 'Szolgáltatás', en: 'Service' }, sub: { hu: 'Női vágás', en: 'A women\'s cut' } },
      { when: { hu: '2. lépés', en: 'Step 2' }, title: { hu: 'Kihez?', en: 'With whom?' }, sub: { hu: 'Réka, vagy „Bárkihez”, aki szabad', en: 'A named stylist, or whoever is free' } },
      { when: { hu: '3. lépés', en: 'Step 3' }, title: { hu: 'Szabad időpont', en: 'A free slot' }, sub: { hu: 'A foglalt sáv nem választható', en: 'A taken slot cannot be picked' } },
      { when: { hu: 'Azonnal', en: 'Straight away' }, title: { hu: 'Visszaigazolás', en: 'Confirmation' }, sub: { hu: 'Visszaigazoló e-mail a vendégnek', en: 'A confirmation e-mail to the customer' } },
    ],
  },
  havidijak: {
    demo: 'https://demo-kutyakozmetika.vercel.app',
    from: { hu: 'a Habfürdő Kutyakozmetika bemutatóból', en: 'from the Habfürdő dog grooming demo' },
    stamp: { hu: 'Magától', en: 'By itself' },
    steps: [
      { when: { hu: '10:42', en: '10:42' }, title: { hu: 'Nem fogadott hívás', en: 'A missed call' }, sub: { hu: 'Épp fürdetnek, nem tudják felvenni', en: 'Mid-bath, nobody can answer' } },
      { when: { hu: '10:42', en: '10:42' }, title: { hu: 'SMS megy ki', en: 'A text goes out' }, sub: { hu: 'Foglalási linkkel; zárás után más szöveggel', en: 'With a booking link; different after hours' } },
      { when: { hu: 'Utána', en: 'Then' }, title: { hu: 'Foglal', en: 'They book' }, sub: { hu: 'Szerda 9:30, közepes kutya', en: 'Wednesday 9:30, a medium dog' }, money: 8900 },
      { when: { hu: 'Másnap', en: 'Next day' }, title: { hu: 'Értékelés-kérés', en: 'Review request' }, sub: { hu: 'Mindenkinek, nem csak az elégedetteknek', en: 'To everyone, not only the happy ones' } },
    ],
  },
  egyedi: {
    demo: 'https://demo-napi-menu.vercel.app',
    from: { hu: 'a Kispipa Büfé bemutatóból', en: 'from the Kispipa buffet demo' },
    stamp: { hu: 'Átadva', en: 'Handed over' },
    steps: [
      { when: { hu: 'Reggel', en: 'Morning' }, title: { hu: 'Mai menü', en: 'Today\'s menu' }, sub: { hu: 'Telefonról beírva, a vendég már látja', en: 'Typed in from a phone, guests see it at once' } },
      { when: { hu: 'Rendelés', en: 'Order' }, title: { hu: 'Elvitelre kéri', en: 'Ordered to take away' }, sub: { hu: 'Átvételi idő 15 percenként', en: 'Pickup times every 15 minutes' } },
      { when: { hu: 'Konyha', en: 'Kitchen' }, title: { hu: 'Blokk a pulton', en: 'A slip at the counter' }, sub: { hu: 'Sorszámmal, a Pult nézetben', en: 'Numbered, in the counter view' } },
      { when: { hu: 'Átvételkor', en: 'At pickup' }, title: { hu: 'Kész, átadva', en: 'Ready, handed over' }, sub: { hu: 'Új, kész, átadva: egy koppintás mindegyik', en: 'New, ready, handed over: one tap each' } },
    ],
  },
}
