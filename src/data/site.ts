// Single source of truth for the whole site.
// Every fact here comes from the approved marketing doc (marketing/product-features-and-selling-points.md, Nov 5 2026)
// and the official price sheet (Oct 26 2026). Change it here and every page updates.

export const SITE = {
  name: 'AE Factory Sales',
  url: 'https://aefactorysales.com',
  tagline: 'Patio enclosures & screens',
  street: '2609 William Tell St',
  // Pin of the Google Business Profile (place ChIJ510x1Bq3QIYRFXxveDPO0GE), Nov 19, 2026
  geo: { lat: 29.876415, lng: -95.344997 },
  streetShort: '2609 William Tell St',
  city: 'Houston',
  region: 'TX',
  zip: '77093',
  phone: '(713) 791-8073',
  phoneHref: 'tel:+17137918073',
  phoneE164: '+1-713-791-8073',
  email: 'info@aefactorysales.com',
  factorySite: 'https://aecustomize.com',
  founded: '2022',
  updated: 'November 2026',
  hours: 'Showroom open 9 am to 5 pm, 7 days a week, by appointment only. Call first to book.',
  // Google "write a review" link, built from the Business Profile's place ID (opens the review box directly).
  // A g.page/r/…/review short link from "Ask for reviews" works the same and can replace it.
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ510x1Bq3QIYRFXxveDPO0GE',
  // Public Google Business Profile (verified, listed as "AE Factory Sales", Patio enclosure supplier).
  googleProfileUrl: 'https://www.google.com/maps?cid=7048360137294052373',
  // YouTube link for the fold-away video (paste the Shorts or watch URL). Empty hides the link.
  youtubeFold: 'https://youtu.be/e296PKRxLe4',
  // Web3Forms access key. Free at web3forms.com, tied to info@aefactorysales.com.
  // Leave empty and the forms run in preview mode (nothing is sent).
  // Web3Forms access keys are public by design (they only allow sending to the inbox they were created for).
  // Photo uploads on the design-visit form need Web3Forms Pro (file attachments). Turn on once the plan supports it.
  photoUploads: false,
  formKey: import.meta.env.PUBLIC_PREVIEW ? '' : import.meta.env.PUBLIC_WEB3FORMS_KEY || '7fdb1023-5888-4467-b512-4679a328c925', // all forms (quotes, reviews, dealers) deliver to info@aefactorysales.com
} as const;

export const WARRANTY = 'Lifetime on the frame, 5 years on parts';
export const WARRANTY_FULL =
  'Lifetime on the frame for the original owner, for as long as you own the home (not transferable to a new owner), and 5 years on all parts. We make and install it, and our Houston factory handles service and warranty work. Covers normal wear and tear. Excludes accidents, intentional damage and acts of God.';
export const FRAME = {
  short: 'Heat-welded PVC-fiber blend, aluminum core, ceramic coating',
  long: 'Every AE frame has heat-welded corners: a PVC and fiber blend with an aluminum rod inside for strength and a scratch-resistant ceramic coating outside.',
  colors: ['Night Gray', 'Bright White'],
};
export const INSTALL = 'Within a month of your order, by our own crew';
export const FINANCING =
  'We work with accredited lenders offering low rates and long terms. Subject to credit approval. Third-party lenders; AE is not a lender.';

export type Product = {
  id: string;
  name: string;
  family: 'polycarbonate' | 'screen' | 'both';
  kind: string;
  blurb: string;
  msrp: number; // lowest installed MSRP, $ per sq ft of opening
  href: string;
  specs: [string, string][];
};

export const PRODUCTS: Product[] = [
  {
    id: 'clearfixed',
    name: 'Clearfixed',
    family: 'polycarbonate',
    kind: 'Fixed polycarbonate panels',
    blurb:
      'A wall of tinted panels that turns a covered patio into a 3-season room. Can be cut into arches and angles to match your roofline.',
    msrp: 31,
    href: '/patio-enclosures/clearfixed/',
    specs: [
      ['Panel', '4 mm polycarbonate, Smokey Gray or Industrial Blue, UV protected on both sides with a hard coat'],
      ['Frame', 'Heat-welded PVC-fiber blend, aluminum core, ceramic coating'],
      ['Panel size', 'Up to 4 × 11.5 ft each, arches available'],
      ['Wind', 'Factory wind tunnel test: polycarbonate panel withstood 50 mph'],
    ],
  },
  {
    id: 'clearfold',
    name: 'Clearfold',
    family: 'polycarbonate',
    kind: 'Folding polycarbonate panels',
    blurb:
      'Polycarbonate panels that fold open on our track. Close them for a 3-season room, fold them away for an open patio.',
    msrp: 40,
    href: '/patio-enclosures/clearfold/',
    specs: [
      ['Panel', 'Tinted polycarbonate, about half as thick as Clearfixed, UV protected both sides'],
      ['Hardware', 'Handle and water stop included; low 3/8 in track standard on openings 16.5 ft and wider'],
      ['Opening', 'Up to 5 ft per pull, 10 ft meeting in the middle'],
      ['Storms', 'Fold away before storms; a panel withstood 50 mph in our factory wind tunnel'],
    ],
  },
  {
    id: 'hexfold',
    name: 'Hexfold',
    family: 'screen',
    kind: 'Retractable honeycomb aluminum screens',
    blurb:
      'Folds out of sight when you want the view and pulls closed when the mosquitoes come out. The look of a high-end retractable screen, with no motor to fail.',
    msrp: 28,
    href: '/patio-screens/hexfold/',
    specs: [
      ['Mesh', 'Honeycomb aluminum, about 115 holes per sq in'],
      ['Frame', 'Heat-welded PVC-fiber blend, aluminum core, ceramic coating; stainless steel wheels'],
      ['Opening', 'Up to 10 × 10 ft per pull, 20 ft wide meeting in the middle'],
      ['Storms', 'Fold away and secure before storms'],
    ],
  },
  {
    id: 'fixed',
    name: 'Fixed Screen',
    family: 'screen',
    kind: '304 stainless steel screens',
    blurb:
      'Our answer to nylon. Stainless steel mesh in a metal-reinforced, heat-welded frame, fitted to help keep bugs and small pests outside.',
    msrp: 24,
    href: '/patio-screens/fixed-screen/',
    specs: [
      ['Mesh', '304 stainless steel'],
      ['Frame', 'Heat-welded PVC-fiber blend, aluminum core, ceramic coating'],
      ['Panel size', 'Up to 4 × 11.5 ft each, arches available'],
      ['Extras', 'Pet doors available'],
    ],
  },
  {
    id: 'hybrid',
    name: 'Hybrid',
    family: 'both',
    kind: 'Polycarbonate and Hexfold mesh in one',
    blurb:
      'Our most flexible system. A polycarbonate layer and a honeycomb aluminum mesh layer on the same opening, and each can cover all of it: run the mesh, close the panels, or fold both back.',
    msrp: 56,
    href: '/patio-enclosures/hybrid/',
    specs: [
      ['Panel', 'Polycarbonate sunshade panel and honeycomb aluminum mesh'],
      ['Hardware', 'Handle and water stop included; low 3/8 in track standard on openings 16.5 ft and wider'],
      ['Opening', 'Up to 9.8 ft per side; up to 19.7 ft wide × 11.5 ft tall meeting in the middle'],
    ],
  },
];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

// Three typical Houston patios. Priced by open wall area we fill (sq ft of openings).
export const SIZES = [
  { id: 's', name: 'Small', low: 150, high: 200, eg: 'About 12 × 10 ft, two open sides, 8 ft tall', sides: 2, w: 12, d: 10, posts: 0 },
  { id: 'm', name: 'Medium', low: 200, high: 300, eg: 'About 20 × 12 ft, two open sides, 8 ft tall', sides: 2, w: 20, d: 12, posts: 1 },
  { id: 'l', name: 'Large', low: 300, high: 400, eg: 'About 22 × 14 ft, three open sides, 8 ft tall', sides: 3, w: 22, d: 14, posts: 2 },
] as const;

export const money = (n: number) => '$' + (Math.round(n / 100) * 100).toLocaleString('en-US');
export const range = (msrp: number, low: number, high: number) => `${money(msrp * low)} to ${money(msrp * high)}`;

// Example patio used for every comparison: 16 × 14 ft, two open sides, 8 ft tall
// = 240 sq ft of openings, 224 sq ft of floor.

// Every city and area we install in, grouped by part of the metro (Frank, Dec 2 2026: list all cities around Houston).
export const CITY_REGIONS: { region: string; cities: string[] }[] = [
  { region: 'Inside Houston', cities: ['Houston', 'Memorial', 'Bellaire', 'West University Place', 'Spring Valley Village', 'Hedwig Village', 'Hunters Creek Village', 'Piney Point Village', 'Bunker Hill Village', 'Jersey Village'] },
  { region: 'North and Northwest', cities: ['Cypress', 'Spring', 'The Woodlands', 'Tomball', 'Klein', 'Magnolia', 'Conroe', 'Montgomery', 'Shenandoah', 'Oak Ridge North', 'Willis', 'Hockley', 'Waller'] },
  { region: 'Northeast', cities: ['Humble', 'Kingwood', 'Atascocita', 'Porter', 'New Caney', 'Crosby', 'Huffman'] },
  { region: 'West', cities: ['Katy', 'Fulshear', 'Brookshire', 'Cinco Ranch'] },
  { region: 'Southwest', cities: ['Sugar Land', 'Richmond', 'Rosenberg', 'Missouri City', 'Stafford', 'Meadows Place', 'Sienna', 'Needville'] },
  { region: 'South and Southeast', cities: ['Pearland', 'Friendswood', 'League City', 'Webster', 'Seabrook', 'Kemah', 'Clear Lake', 'Dickinson', 'Alvin', 'Manvel'] },
  { region: 'East', cities: ['Pasadena', 'Deer Park', 'La Porte', 'Baytown', 'Channelview'] },
];
export const CITIES = CITY_REGIONS.flatMap((r) => r.cities);

// Cities that have their own page (built from a real project there). Key = name as shown in lists.
export const CITY_PAGES: Record<string, string> = {
  Katy: '/service-area/katy/',
  'Sugar Land': '/service-area/sugar-land/',
  Cypress: '/service-area/cypress/',
  Richmond: '/service-area/richmond/',
  Conroe: '/service-area/lake-conroe/',
};

export const FACTS = {
  vlt: '48%',
  shgc: '0.45',
  wind: '50 mph',
  windNote: "In our Houston factory's in-house wind tunnel test, a polycarbonate panel withstood 50 mph winds (a strong gale, Beaufort 9).",
  mesh: 'about 115 holes per sq in',
};

export type QA = { q: string; a: string };

export const EXAMPLE = {
  label: '16 × 14 ft covered patio, two open sides, 8 ft tall',
  openings: 240,
  floor: 224,
  rows: [
    { name: '4-season glass sunroom', low: 45000, high: 90000, ours: false },
    { name: '3-season sunroom', low: 18000, high: 52000, ours: false },
    { name: 'Motorized roll-down screens', low: 9600, high: 10800, ours: false },
    { name: 'AE Clearfixed to Clearfold', low: 7400, high: 9600, ours: true },
    { name: 'AE Fixed Screen to Hexfold', low: 5800, high: 6700, ours: true },
  ],
  footnote:
    'Example patio: 16 × 14 ft, two open sides, 8 ft tall (240 sq ft of openings, 224 sq ft of floor). Sunroom ranges from the HomeGuide cost guide (Oct 2026), per floor sq ft applied to 224 sq ft. Motorized screens at $40 to $45 per sq ft of opening, Houston market pricing. AE ranges use our lowest installed prices on 240 sq ft of openings.',
};

export const FAQ: Record<string, QA[]> = {
  cost: [
    {
      q: 'How much does a patio enclosure cost in Houston?',
      a: 'Our installed prices start at $24 per sq ft for Fixed Screen, $28 for Hexfold, $31 for Clearfixed, $40 for Clearfold and $56 for the Hybrid, measured by the open wall area we fill. A 16 × 14 ft covered patio with two open sides runs about $5,800 to $6,700 in metal screens, or $7,400 to $9,600 as a polycarbonate 3-season room. Your exact price comes from a free site visit.',
    },
    {
      q: 'How much does it cost to enclose a patio in Houston?',
      a: `For a typical ${EXAMPLE.label} (${EXAMPLE.openings} sq ft of openings), metal screens run about $5,800 to $6,700 installed and a polycarbonate 3-season room about $7,400 to $9,600. The Hybrid, with panels and mesh in one system, is about $${(Math.round(EXAMPLE.openings * 56 / 100) * 100).toLocaleString()}. Your exact price comes after we measure.`,
    },
    {
      q: 'What does a patio enclosure cost per square foot?',
      a: 'From $24 to $56 per square foot of opening, installed: Fixed Screen $24, Hexfold $28, Clearfixed $31, Clearfold $40 and Hybrid $56. That is per square foot of the open wall we fill, not floor area, so compare whole-project totals.',
    },
    {
      q: 'Why do you price by the square foot of opening?',
      a: 'Two patios that look alike can have very different openings. We price the open wall area we fill in, not your floor space, so you pay for what your patio actually needs. Two open sides on a 16 × 14 ft patio at 8 ft tall is about 240 sq ft.',
    },
    {
      q: 'What is included in the price?',
      a: 'One price covers design, the free site visit, CNC fabrication and testing in our Houston factory, installation by our own crew, parts and our warranty. Prices run from $24 to $56 per sq ft of opening, installed. Arches, extra posts and locks add to the total, and your quote lists every item.',
    },
    {
      q: 'Do you offer financing?',
      a: FINANCING,
    },
    {
      q: 'How do deposit and payment work?',
      a: 'Every system is custom built for your patio, so we ask for a 50% deposit when you place the order. The other 50% is due before installation, once we show you your order is finished.',
    },
  ],
  room: [
    {
      q: 'Is a polycarbonate patio enclosure cheaper than a glass sunroom?',
      a: 'They are different projects. A sunroom addition builds a new room with its own foundation, roof and walls; an AE room fills in the open sides of the covered patio you already have. For a 16 × 14 ft space, sunroom additions run about $18,000 (3-season) to $90,000 (4-season glass) (HomeGuide, Oct 2026), while Clearfixed or Clearfold on an existing patio with two open sides runs about $7,400 to $9,600 installed, before sales tax.',
    },
    {
      q: 'Is it air-conditioned?',
      a: 'Not built in. It is a 3-season room for an existing covered patio: shaded and sheltered, not insulated. Adding air conditioning is optional and can help: closed polycarbonate panels help hold cooled air in, so a portable or mini-split unit makes hot days more comfortable. Without AC, we design folding or screened sections for airflow at the visit.',
    },
    {
      q: 'What is the difference between Clearfixed and Clearfold?',
      a: 'Both are tinted polycarbonate. Clearfixed panels stay in place like a wall of windows and can be cut into arches and angles. Clearfold panels fold open on our track, so you can turn the room back into an open patio. Clearfixed starts at $31 per sq ft of opening installed and Clearfold at $40.',
    },
    {
      q: 'How much light and heat comes through the panels?',
      a: 'Smokey Gray panels tested at 48% visible light transmission and a 0.45 solar heat gain coefficient. That means they cut glare like sunglasses while you still see the yard. These values were measured on Smokey Gray panels.',
    },
    {
      q: 'How do I clean polycarbonate?',
      a: 'Use a soft cloth, mild soap and water. Skip abrasive pads and harsh cleaners. Our panels have a hard coat, but polycarbonate still scratches more easily than glass.',
    },
    {
      q: 'Does rain get in?',
      a: 'Light rain, no. Rubber gaskets and U-channels custom made for our system close the gaps and keep a seamless look. In heavy, wind-driven rain a small amount can get in, so think of it as a sheltered room, not a watertight one.',
    },
    {
      q: 'Can you replace a single panel?',
      a: 'Yes. If one panel gets damaged, the factory can replace just that panel. Replacement is quoted for the repair.',
    },
    {
      q: 'Are the panels UV protected?',
      a: 'Yes. Our polycarbonate has UV protection on both sides plus a hard coat against everyday scratches.',
    },
    {
      q: 'Why are the panels tinted?',
      a: 'On purpose. Untinted polycarbonate would let in too much heat for a Houston patio, so every AE panel is tinted: Smokey Gray, the usual home pick, or Industrial Blue.',
    },
    {
      q: 'Are folding panels hard to open?',
      a: 'No. Each leaf is about 5 inches wide and folds down to about 0.2 inches, and the panels hang from a free-floating top track, so they glide by hand with little effort.',
    },
  ],
  screens: [
    {
      q: 'What is Hexfold?',
      a: 'Hexfold is our retractable patio screen. Honeycomb aluminum mesh with about 115 holes per square inch folds on our track, so you can open the patio to the view or close it against mosquitoes. It opens and closes by hand, so there is no motor to fail and no wiring.',
    },
    {
      q: 'Will metal patio screens help with snakes and mice?',
      a: 'They are built to help. Fixed Screen uses 304 stainless steel mesh and Hexfold uses honeycomb aluminum mesh, CNC-cut to your openings. The fit around the screen matters as much as the mesh, so at the site visit we check bottom edges, doors and any pet opening. We do not promise a pest-free patio.',
    },
    {
      q: 'Are your screens metal or fabric?',
      a: 'Metal. Hexfold uses honeycomb aluminum mesh and Fixed Screen uses 304 stainless steel mesh. The frames are metal-reinforced at the core and carry a lifetime warranty, with 5 years on parts. Ask to see both mesh samples at your site visit.',
    },
    {
      q: 'Do AE folding screens work when the power goes out?',
      a: 'Yes. Hexfold opens and closes by hand with its handle, so it does not need household electricity. Clearfold and the Hybrid fold by hand too, so none of our folding systems needs power. Fold it away and secure it before a storm.',
    },
    {
      q: 'Do Hexfold screens need maintenance?',
      a: 'A little. Twice a year, spray a light lubricant such as WD-40 into the top track housing. Our install team goes over it with you at the final walkthrough. There is no motor or wiring to service.',
    },
    {
      q: 'Is Hexfold cheaper than motorized screens?',
      a: 'Motorized roll-down screens run about $40 to $45 per sq ft of opening in Houston. Hexfold starts at $28 per sq ft installed, with no motor or wiring.',
    },
    {
      q: 'Will my cats claw through the screens?',
      a: 'Fixed Screen uses 304 stainless steel mesh, which stands up to claws far better than fabric screen. No screen is indestructible, so we never call it pet-proof. A doggy door in small, medium or large can be added; we help you pick the right size for your cats.',
    },
    {
      q: 'Can I add a doggy door?',
      a: 'Yes. A doggy door is a $200 add-on in small, medium or large, built into a compatible screen panel. We help you pick the size and spot at the site visit. A pet opening is also a way in for other animals, so we plan its closure with you.',
    },
  ],
  general: [
    {
      q: 'Are patio screens safe in Houston storms?',
      a: 'In our Houston factory\'s in-house wind tunnel test, a polycarbonate panel withstood 50 mph winds (a strong gale, Beaufort 9). Before a big storm, fold away and secure the folding systems. This is an everyday durability test, not a hurricane rating.',
    },
    {
      q: 'Do I need a roof over my patio?',
      a: 'Yes. Our enclosures and screens are built for existing roofed patios. Our track mounts to your posts, beams and slab. We can add posts where an opening needs one, running along your existing beams. Panels can be up to 11.5 ft tall (fixed panels and the Hybrid; 10 ft for Hexfold and Clearfold).',
    },
    {
      q: 'Do I need a city permit?',
      a: 'Our enclosures are not considered permanent fixtures, so they do not require a city building permit. Your HOA may still want to approve them; we provide the packet for the application (drawings, specs, samples, photos of past jobs and our warranty), though approval is up to your HOA.',
    },
    {
      q: 'How long does installation take?',
      a: 'Within a month of your order, after HOA approval if your HOA requires it. We measure at the free site visit, build and test your whole job at our Houston factory, then our own crew installs it, usually in 1 day. We never use subcontractors.',
    },
    {
      q: 'What does the warranty cover?',
      a: WARRANTY_FULL,
    },
    {
      q: 'What are the frames made of, and what colors come standard?',
      a: 'Every frame has heat-welded corners: a PVC and fiber blend with an aluminum rod inside and a scratch-resistant ceramic coating outside. Frames come in Night Gray or Bright White. Polycarbonate panels come in Smokey Gray or Industrial Blue. Frames carry a lifetime warranty and all parts carry 5 years.',
    },
    {
      q: 'Do you work with HOAs?',
      a: 'Yes. For your HOA or architectural review application we provide drawings of each opening, product spec sheets, frame color, mesh and tint samples, photos of past AE jobs and our written warranty. Frames come in 2 standard colors, Night Gray and Bright White. Approval is up to your HOA.',
    },
    {
      q: 'Where do you install?',
      a: `Across greater Houston: inside the city and the Memorial villages, north to Cypress, The Woodlands and Conroe, northeast to Kingwood and Crosby, west to Katy and Fulshear, southwest to Sugar Land and Richmond, south to Pearland and League City, and east to Pasadena and Baytown. That's ${CITIES.length} cities and areas in all; the full list is on our service area page. Not on the list? Call and ask. Every job is built in our factory next to the showroom at 2609 William Tell St, Houston, TX 77093.`,
    },
    {
      q: 'Can a wheelchair roll over the track?',
      a: 'Yes, with our low track. It is a 3/8 in profile machined from solid 304 stainless steel, under the 1/2 in threshold height allowed in the ADA standards, so wheelchairs, walkers, strollers and carts roll over it. It comes standard, with a ramp, on openings 16.5 ft and wider. On narrower openings it is an add-on, quoted at your design visit; without it the standard track is 5/8 in tall. We check access with you at the visit.',
    },
    {
      q: 'Can I see it in person?',
      a: 'Yes, by appointment only. Showroom hours are 9 am to 5 pm, 7 days a week. Call (713) 791-8073 to book a time first, so someone is there to walk you through every system. The showroom is at 2609 William Tell St, Houston, TX 77093, with customer parking on site. You can also book a free site visit and we will bring samples to your home.',
    },
  ],
};

// Products menu in the header: every product page, grouped the way homeowners shop.
export const PRODUCT_MENU = [
  { group: 'Enclose it', items: [
    { href: '/patio-enclosures/', label: 'Patio enclosures', note: 'Overview, all systems' },
    { href: '/patio-enclosures/three-season-rooms/', label: '3-season rooms', note: 'Polycarbonate panels' },
    { href: '/patio-enclosures/clearfixed/', label: 'Clearfixed', note: 'Fixed panels' },
    { href: '/patio-enclosures/clearfold/', label: 'Clearfold', note: 'Folding panels' },
    { href: '/patio-enclosures/hybrid/', label: 'Hybrid', note: 'Panels and mesh in one' },
  ] },
  { group: 'Screen it', items: [
    { href: '/patio-screens/', label: 'Patio screens', note: 'Overview, both screens' },
    { href: '/patio-screens/hexfold/', label: 'Hexfold', note: 'Folding metal screens' },
    { href: '/patio-screens/fixed-screen/', label: 'Fixed Screen', note: 'Stainless steel mesh' },
    { href: '/patio-screens/pet-resistant/', label: 'Pet-resistant screens', note: 'Doggy door add-on available' },
    { href: '/patio-screens/garage/', label: 'Garage screens', note: 'One to three bays' },
  ] },
];

export const NAV = [
  { href: '/pricing/', label: 'Pricing' },
  { href: '/projects/', label: 'Projects' },
  { href: '/patio-visualizer/', label: 'Visualizer' },
  { href: '/why-ae/', label: 'Why AE' },
  { href: '/learn/', label: 'Learn' },
];

// Public social profiles (footer icons + schema sameAs). Add Yelp once its public page link is confirmed.
export const SOCIAL: { name: string; href: string; icon: string }[] = [
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597018014656', icon: 'M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.2-.6.6-.6z' },
  { name: 'YouTube', href: 'https://www.youtube.com/@AEFactorySales', icon: 'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15V9l5.2 3z' },
  { name: 'Instagram', href: 'https://www.instagram.com/aefactorysales/', icon: 'M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17.3 5.6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 1.8A3.7 3.7 0 0 0 3.8 7.5v9a3.7 3.7 0 0 0 3.7 3.7h9a3.7 3.7 0 0 0 3.7-3.7v-9a3.7 3.7 0 0 0-3.7-3.7z' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@aefactorysales', icon: 'M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.3 6.2V8.6a7.7 7.7 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z' },
  { name: 'Nextdoor', href: 'https://nextdoor.com/page/ae-factory-sales-houston-tx', icon: 'M12 3 2 11h3v9h5v-6h4v6h5v-9h3z' },
];
