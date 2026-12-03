/* Szemléltetés scenes on the service doors (2026-12-03, Máté chose this
   exception to DESIGN.md's "no fake product chrome" rule): a scene may only
   replay the flow of a LIVE demo the portfolio lists, is labelled
   "Szemléltetés", and links to that demo. Every step below is something that
   demo really does (checked against its source the same day); scenes.test.js
   holds the demo link to the project list. The upkeep door has no demo
   behind it, so it gets no scene. */
export const SCENES = {
  weboldalak: {
    demo: 'https://demo-bemutatkozo.vercel.app',
    from: { hu: 'a Kovács Villanyszerelés bemutatóból', en: 'from the Kovacs Electrical demo' },
    stamp: { hu: 'Elküldve', en: 'Sent' },
    steps: [
      { when: { hu: 'Telefonon', en: 'On a phone' }, title: { hu: 'Megnyitja az oldalt', en: 'Opens the site' }, sub: { hu: 'Látja: „Most hívható, 17:00-ig”', en: 'Sees they can call now, until 17:00' } },
      { when: { hu: '1. lépés', en: 'Step 1' }, title: { hu: 'Munkát választ', en: 'Picks the job' }, sub: { hu: 'Felkapcsol egy kismegszakítót: Konnektor', en: 'Flips a breaker: socket' } },
      { when: { hu: '2. lépés', en: 'Step 2' }, title: { hu: 'Ajánlatot kér', en: 'Asks for a quote' }, sub: { hu: 'Név, telefon, település', en: 'Name, phone, town' } },
      { when: { hu: 'Egy érintés', en: 'One tap' }, title: { hu: 'Elküldi', en: 'Sends it' }, sub: { hu: 'A kismegszakítók sorban lekapcsolnak', en: 'The breakers switch off one by one' } },
    ],
  },
  eladas: {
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
  ugyfelek: {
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
}
