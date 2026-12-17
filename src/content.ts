import photoData from './photos.json' with { type: 'json' };

export interface Photo {
  id: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  src: string;
  srcSet: string;
  avifSrcSet?: string;
  position?: string;
}

export const photos = photoData as Photo[];
const capacity = { guests: 8, bedrooms: 4, beds: 5, bathrooms: 3.5, fullBathrooms: 3, partialBathrooms: 1 };
export const property = {
  name: 'The Basecamp at Bryce',
  location: 'Basye, Virginia · Shenandoah Valley',
  address: { addressLocality: 'Basye', addressRegion: 'VA', addressCountry: 'US' },
  capacity,
  bookingUrl: 'https://airbnb.com/h/thebasecampatbryce',
  parking: 'Plenty of parking for 4–5 cars',
  fireplaceNote: 'The indoor fireplaces are decorative only and cannot be lit or used.',
  facts: [
    { value: String(capacity.guests), label: 'guests' },
    { value: String(capacity.bedrooms), label: 'bedrooms' },
    { value: String(capacity.beds), label: 'beds' },
    { value: String(capacity.bathrooms), label: 'bathrooms' },
  ],
  checkIn: 'After 4:00 PM',
  checkOut: 'Before 10:00 AM',
};

export const links = { lakeLaura: 'https://bryceresort.com/summer/lake-laura' };

export const familyStay = {
  hero: 'Slow mornings. Mountain adventures. Settle into our four-bedroom home in Basye, Virginia, near Lake Laura. Sleeps 8, with a private hot tub and room for two families to unwind.',
  introduction: 'Our four-bedroom vacation rental in Basye, Virginia, is in the Bryce Resort community near Lake Laura. Share a mountain getaway with another family or your favorite small group: 3.5 bathrooms and space for up to 8 guests make it easy to spend time together and still find a quiet corner.',
  everyday: 'Gather in the main living room, head downstairs for ping-pong and arcade games, or let little explorers settle into the woodland play area. A fully equipped kitchen and screened-in and open-air decks make shared meals and slow mornings part of the stay. Outside, enjoy a private hot tub, a mini putting green on the patio, and a wooded fire pit with Adirondack seating for six.',
  bedrooms: 'One king, three queens, and one single bed.\nFour bedrooms for a group of up to 8.',
} as const;

export const patio = {
  status: 'FRESH AIR. A LITTLE MORE PLAY. A LONGER EXHALE.',
  title: 'Your evening starts outside.',
  description: 'After a day of mountain adventures, settle into the private hot tub, sneak in a putting match, or follow the lights to the fire pit under the trees.',
  amenities: [
    { id: 'hot-tub', name: 'Private hot tub', text: 'A long soak on the covered patio after a day on the mountain.' },
    { id: 'putting-green', name: 'Mini putting green', text: 'A little friendly competition, right on the patio. Who’s up for one more putt?' },
    { id: 'fire-pit', name: 'Fire pit under the trees', text: 'Adirondack seating for six, string lights, and time to linger together.' },
  ],
} as const;

export const navigation = [
  { label: 'The home', href: '#the-home' },
  { label: 'Patio evenings', href: '#patio' },
  { label: 'Lake days', href: '#lake-laura' },
  { label: 'Adventure', href: '#adventure' },
  { label: 'Explore nearby', href: '#explore' },
];

export const comforts = [
  { icon: 'coffee', title: 'Your morning, made', text: 'Brew a full pot or a single Keurig cup, then make it your own with flavored syrups at the stocked coffee bar.' },
  { icon: 'trees', title: 'A little room to breathe', text: 'A private patio hot tub, screened-in and open-air decks, and a wooded fire pit with Adirondack seating for six.' },
  { icon: 'games', title: 'A little friendly competition', text: 'Ping-pong, Pac-Man, and racing and golf arcade games downstairs. A woodland play tent for little explorers.' },
  { icon: 'home', title: 'Together, with room to spread out', text: 'Four bedrooms and 3.5 bathrooms for up to 8 guests, a fully equipped kitchen, and living areas on the main and lower levels.' },
] as const;

export const bedrooms = [
  { id: 'bedroom-1', name: 'Bedroom one', bed: '1 king bed', note: 'Main floor · Ski-inspired' },
  { id: 'bedroom-2', name: 'Bedroom two', bed: '1 queen bed', note: 'Upstairs · Golf-inspired' },
  { id: 'bedroom-3', name: 'Bedroom three', bed: '1 queen bed + 1 single bed', note: 'Upstairs · Lake-inspired' },
  { id: 'bedroom-4', name: 'Bedroom four', bed: '1 queen bed', note: 'Lower level · Bike-inspired' },
];

export const activities = [
  { id: 'ski', icon: 'snow', season: 'WINTER DAYS', title: 'Find your mountain legs.', text: 'Ski and snowboard at Bryce Resort, whether you’re finding your first turns or heading back for another run. Then come home to a cozy evening.', linkLabel: 'Skiing at Bryce', url: 'https://bryceresort.com/winter/ski-and-snowboard' },
  { id: 'bike', icon: 'bike', season: 'TRAIL SEASON', title: 'A few more laps. Always.', text: 'Head to Bryce Bike Park for lift-served downhill trails and a day of finding your flow. Explore rentals and lessons through the resort.', linkLabel: 'Explore the bike park', url: 'https://bryceresort.com/summer/bike-park' },
  { id: 'golf', icon: 'golf', season: 'FAIRWAY MORNINGS', title: 'Take the scenic round.', text: 'Tree-lined fairways, mountain scenery, and 18 holes at Bryce. Make a tee time, take your time, and enjoy a different kind of green.', linkLabel: 'Golf at Bryce', url: 'https://bryceresort.com/summer/golf-course' },
] as const;

export const recommendations = [
  { category: 'PIZZA & A PINT', name: 'Pale Fire Brewing', location: 'Basye', text: 'Our family’s go-to for pizza after a day outside, with a local beer for the grown-ups.', url: 'https://www.palefirebrewing.com/basye/', label: 'Visit Pale Fire' },
  { category: 'A DIFFERENT KIND OF ADVENTURE', name: 'Shenandoah Caverns', location: 'Quicksburg', text: 'Head underground for a guided cave tour and a closer look at the Valley’s remarkable formations.', url: 'https://shenandoahcaverns.com/tickets-and-tours/', label: 'Plan a cavern visit' },
  { category: 'SIP & SLOW DOWN', name: 'Cave Ridge Vineyard', location: 'Mount Jackson', text: 'Taste local wines and settle in for a relaxed afternoon in the Shenandoah Valley.', url: 'https://www.caveridge.com/visitus', label: 'Visit the vineyard' },
  { category: 'AN EVENING OUT', name: 'Music in Orkney Springs', location: 'Shrine Mont', text: 'Make a night of an outdoor concert at the Shenandoah Valley Music Festival’s historic mountain venue.', url: 'https://musicfest.org/about/venue/', label: 'Explore the festival' },
];

export const faqs = [
  { question: 'Where is Basecamp at Bryce?', answer: 'Basecamp is an independently hosted vacation rental in Basye, Virginia, in the Shenandoah Valley. The home is in the Bryce Resort community near Lake Laura, with skiing, mountain biking, and golf offered separately by the resort.' },
  { question: 'Does the home have a private hot tub?', answer: 'Yes. The private hot tub is on the covered back patio, alongside a mini putting green. There is also a wooded fire pit area with Adirondack seating for six. These amenities are at the home; resort activities and Lake Laura access are separate.' },
  { question: 'How many people can stay?', answer: 'The home welcomes up to 8 guests, with 4 bedrooms, 5 beds, and 3.5 bathrooms. Sleeping arrangements include one king, three queens, and one single bed.' },
  { question: 'Is Basecamp a good fit for two families?', answer: 'For two families totaling up to 8 guests, there are four bedrooms across three levels, 3.5 bathrooms, a main living room, and a downstairs living and game area. Kids have a woodland-themed play space, while the kitchen and decks offer places to gather. Check the bedroom arrangements above to make sure they work for your group.' },
  { question: 'How do we check availability and book?', answer: 'All bookings are made through Airbnb. Use any “Check availability on Airbnb” button to see current dates, the full price for your stay, house rules, and the cancellation policy that applies to your reservation.' },
  { question: 'What are the check-in and checkout times?', answer: `Check-in is ${property.checkIn.toLowerCase()} and checkout is ${property.checkOut.toLowerCase()}. The home offers self check-in with a smart lock. Arrival details are shared through your reservation.` },
  { question: 'Can we use the fireplaces?', answer: property.fireplaceNote },
  { question: 'What can we enjoy outside at Basecamp?', answer: 'The private hot tub and mini putting green are installed on the paved back patio. The wooded fire pit area has Adirondack seating for six. There are also screened-in and open-air decks for fresh air and time together. See Airbnb for current amenity details and house rules.' },
  { question: 'Is the sauna available?', answer: 'The planned 6-person sauna is not yet available. Completion is estimated for January 2027; please confirm with us on Airbnb before booking if the sauna is part of your plans.' },
  { question: 'Are resort activities and lake access included?', answer: 'Resort activities, lift tickets, tee times, Lake Laura beach access, and equipment rentals are separate offerings unless your reservation explicitly states otherwise. Check Bryce Resort for current access information, seasonal availability, pricing, and reservations.' },
  { question: 'What is the Lake Laura walk like?', answer: 'The loop is approximately 2.5 miles, with wooded stretches and lake views. Bryce describes it as easy to moderate, and it is not wheelchair accessible. Allow time for uneven natural terrain and check trail conditions before you set out.' },
  { question: 'What about Wi-Fi, parking, and laundry?', answer: `The home has Wi-Fi, a dedicated workspace, ${property.parking.toLowerCase()}, a washer and dryer, and air conditioning. You can find the complete, current amenity list and house rules on Airbnb.` },
];

export const soundtrack = {
  autoplay: true,
  title: 'Twilight at Basecamp',
  description: 'A quiet lakeside soundtrack',
  src: './audio/twilight-at-basecamp.mp3',
  credit: 'Original instrumental generated with ElevenLabs Music v2',
} as const;
