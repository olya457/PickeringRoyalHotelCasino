import {royalImagery} from './royalImagery';
import type {ArrivalSlide, ConciergeItem, ResortEvent, ShuttleDay, StayMemory, TaxiTier} from './resortTypes';

export const arrivalSlides: ArrivalSlide[] = [
  {
    id: 'velvet-arrival',
    title: 'Welcome to Your Stay',
    subtitle: "View your reservation details, booking code, stay dates, room number, and today's featured event from one convenient place.",
    image: royalImagery.atriumFirstLight,
  },
  {
    id: 'quiet-service',
    title: 'Concierge at Your Service',
    subtitle: 'Request extra pillows, blankets, towels, toiletries, and other room essentials in just a few taps.',
    image: royalImagery.conciergeQuietDesk,
  },
  {
    id: 'resort-rituals',
    title: 'Discover Resort Experiences',
    subtitle: "Browse today's activities, event schedules, locations, and detailed information to make the most of your stay.",
    image: royalImagery.banquetNebulaHall,
  },
  {
    id: 'suite-ambience',
    title: 'Your Room. Your Comfort.',
    subtitle: 'Adjust the room temperature, lighting, brightness, modes, and timers directly from your phone.',
    image: royalImagery.terraceAmberEvening,
  },
  {
    id: 'polished-routes',
    title: 'Travel Made Easy',
    subtitle: 'Book a taxi instantly, schedule future rides, and check the airport shuttle timetable without leaving the app.',
    image: royalImagery.suiteStarlitComfort,
  },
];

export const conciergeItems: ConciergeItem[] = [
  {
    id: 'cloud-pillow',
    title: 'Extra Pillow',
    description: 'Request an additional pillow for extra comfort during your stay.',
    image: royalImagery.cloudRestPillow,
  },
  {
    id: 'warm-blanket',
    title: 'Extra Blanket',
    description: 'Stay warm with an extra blanket delivered to your room.',
    image: royalImagery.warmLayerBlanket,
  },
  {
    id: 'fresh-linens',
    title: 'Fresh Towels',
    description: 'Receive a fresh set of clean bath and hand towels.',
    image: royalImagery.crispBathLinens,
  },
  {
    id: 'vanity-set',
    title: 'Toiletries Kit',
    description: 'Order complimentary toiletries, including shampoo, soap, and essentials.',
    image: royalImagery.essentialVanitySet,
  },
  {
    id: 'wardrobe-hangers',
    title: 'Extra Hangers',
    description: 'Receive additional hangers to organize your wardrobe with ease.',
    image: royalImagery.wardrobeEaseHangers,
  },
  {
    id: 'brew-refill',
    title: 'Coffee & Tea Refill',
    description: 'Refresh your in-room coffee, tea, sugar, and beverage supplies.',
    image: royalImagery.morningBrewReplenish,
  },
  {
    id: 'suite-refresh',
    title: 'Room Cleaning',
    description: 'Request room cleaning at a convenient time during your stay.',
    image: royalImagery.quietSuiteRefresh,
  },
  {
    id: 'little-cradle',
    title: 'Baby Crib',
    description: 'Request a comfortable baby crib prepared for your little one.',
    image: royalImagery.littleGuestCradle,
  },
];

export const resortEvents: ResortEvent[] = [
  {
    id: 'lakeside-dawn-yoga',
    title: 'Sunrise Lakeside Yoga',
    short: 'Morning wellness by the lake',
    location: 'Lakeside Deck',
    time: '7:00 AM - 8:00 AM',
    image: royalImagery.lakesideDawnYoga,
    paragraphs: [
      'Start your morning with a relaxing yoga session overlooking the peaceful lake. Professional instructors guide guests through gentle movements suitable for all experience levels. Fresh air and scenic surroundings create the perfect beginning to the day.',
      "After the session, enjoy complimentary herbal tea and fresh fruit while taking in the beautiful Canadian landscape. It's an ideal opportunity to recharge both body and mind before exploring the resort.",
    ],
  },
  {
    id: 'canadian-cellar-selection',
    title: 'Canadian Wine Tasting',
    short: 'Local wineries premium selection',
    location: 'Wine Lounge',
    time: '4:00 PM - 5:30 PM',
    image: royalImagery.canadianCellarSelection,
    paragraphs: [
      'Discover a curated collection of premium wines produced by renowned Canadian vineyards. Our sommelier introduces each selection while sharing stories about regional wine traditions and production methods. Guests can enjoy carefully paired artisan cheeses throughout the tasting.',
      "Whether you're an experienced enthusiast or simply curious, this event offers a relaxed and elegant atmosphere. Reservations are recommended due to limited seating.",
    ],
  },
  {
    id: 'seasonal-chef-table',
    title: "Chef's Signature Dinner",
    short: 'Exclusive seasonal tasting menu',
    location: 'Signature Restaurant',
    time: '6:30 PM - 9:00 PM',
    image: royalImagery.seasonalChefTable,
    paragraphs: [
      'Experience a carefully crafted multi-course dinner featuring fresh seasonal ingredients sourced from local farms and coastal suppliers. Each course highlights modern Canadian cuisine with refined presentation and bold flavors. Our executive chef introduces the inspiration behind every dish.',
      'Guests can enhance the evening with optional wine pairings selected to complement each course. This dining experience is designed for unforgettable evenings in an elegant setting.',
    ],
  },
  {
    id: 'sunset-terrace-pour',
    title: 'Sunset Terrace Lounge',
    short: 'Cocktails with scenic views',
    location: 'Rooftop Terrace',
    time: '7:00 PM - 9:30 PM',
    image: royalImagery.sunsetTerracePour,
    paragraphs: [
      'Relax as the sun sets over the surrounding landscape while enjoying handcrafted signature cocktails. Comfortable lounge seating and live acoustic music create a sophisticated yet welcoming atmosphere. Seasonal beverages and premium spirits are available throughout the evening.',
      "It's the perfect setting for couples, friends, or anyone looking to unwind after a day of activities. Reservations are not required.",
    ],
  },
  {
    id: 'lobby-jazz-velvet',
    title: 'Live Jazz Evening',
    short: 'Smooth music and cocktails',
    location: 'Lobby Lounge',
    time: '8:00 PM - 10:00 PM',
    image: royalImagery.lobbyJazzVelvet,
    paragraphs: [
      'Spend the evening listening to talented local jazz musicians performing timeless classics and contemporary favorites. Comfortable seating and warm lighting create an intimate concert experience. Signature cocktails and light appetizers are served throughout the performance.',
      'Guests are welcome to enjoy the music at their own pace while relaxing in one of the resort\'s most elegant spaces. Every performance offers a unique atmosphere.',
    ],
  },
  {
    id: 'forest-guide-path',
    title: 'Guided Nature Walk',
    short: 'Explore nearby forest trails',
    location: 'Main Lobby',
    time: '9:00 AM - 11:00 AM',
    image: royalImagery.forestGuidePath,
    paragraphs: [
      "Join experienced guides for a peaceful walk through beautiful Canadian forest trails surrounding the resort. Learn about native wildlife, local plants, and the area's natural history while enjoying fresh mountain air. The route is suitable for most fitness levels.",
      'Frequent stops allow guests to admire scenic viewpoints and take memorable photographs. Comfortable walking shoes are recommended.',
    ],
  },
  {
    id: 'garden-firelight-gathering',
    title: 'Fireside Marshmallow Night',
    short: 'Cozy outdoor evening gathering',
    location: 'Fire Pit Garden',
    time: '8:30 PM - 10:00 PM',
    image: royalImagery.gardenFirelightGathering,
    paragraphs: [
      'Gather around a crackling fire with family and friends for a relaxing outdoor evening. Roast marshmallows, enjoy warm beverages, and share stories beneath the stars. Soft background music creates a welcoming atmosphere for guests of all ages.',
      'Blankets are provided for additional comfort during cooler evenings. This experience captures the charm of a traditional Canadian resort getaway.',
    ],
  },
  {
    id: 'maple-pastry-studio',
    title: 'Maple Dessert Workshop',
    short: 'Traditional Canadian sweet treats',
    location: 'Culinary Studio',
    time: '2:00 PM - 3:30 PM',
    image: royalImagery.maplePastryStudio,
    paragraphs: [
      "Learn how to prepare delicious desserts inspired by Canada's famous maple syrup traditions. Professional pastry chefs demonstrate simple techniques before guiding guests through hands-on preparation. Every participant creates their own signature dessert.",
      'At the end of the workshop, everyone enjoys freshly prepared creations together. Printed recipes are available to take home.',
    ],
  },
  {
    id: 'spa-mindful-stillness',
    title: 'Spa Wellness Session',
    short: 'Relaxation and mindfulness experience',
    location: 'Wellness Spa',
    time: '10:00 AM - 11:30 AM',
    image: royalImagery.spaMindfulStillness,
    paragraphs: [
      'Escape everyday stress with a guided wellness session combining breathing exercises, gentle stretching, and mindfulness techniques. Experienced therapists help guests achieve complete relaxation in a peaceful environment. Soft lighting and calming aromas enhance the experience.',
      'Following the session, guests may enjoy herbal refreshments in the spa relaxation lounge. Advance booking is recommended.',
    ],
  },
  {
    id: 'garden-cinema-stars',
    title: 'Family Movie Night',
    short: 'Classic films under stars',
    location: 'Garden Cinema',
    time: '8:00 PM - 10:00 PM',
    image: royalImagery.gardenCinemaStars,
    paragraphs: [
      'Enjoy an outdoor movie experience designed for guests of all ages. Comfortable seating, cozy blankets, and freshly prepared popcorn create a memorable evening beneath the night sky. Family-friendly films are carefully selected each week.',
      'Warm drinks and light snacks are available throughout the screening. Weather permitting.',
    ],
  },
  {
    id: 'cafe-morning-social',
    title: 'Morning Coffee Social',
    short: 'Meet fellow travelers daily',
    location: 'Cafe Lounge',
    time: '8:30 AM - 9:30 AM',
    image: royalImagery.cafeMorningSocial,
    paragraphs: [
      'Start your morning with freshly brewed specialty coffee while meeting other guests in a relaxed social setting. Local pastries and seasonal fruit are served alongside premium beverages. Friendly staff are available to recommend local attractions and activities.',
      'Whether traveling alone or with family, this gathering provides a welcoming start to the day. Everyone is invited to join.',
    ],
  },
  {
    id: 'observatory-night-sky',
    title: 'Stargazing Experience',
    short: "Discover Canada's night sky",
    location: 'Scenic Observation Deck',
    time: '9:30 PM - 11:00 PM',
    image: royalImagery.observatoryNightSky,
    paragraphs: [
      "Experience the beauty of Canada's clear night skies through guided stargazing with professional telescopes. Learn about constellations, planets, and seasonal celestial events from knowledgeable astronomy enthusiasts. The peaceful setting makes every observation unforgettable.",
      'Warm blankets and hot chocolate are provided for guest comfort throughout the evening. Weather conditions may affect visibility.',
    ],
  },
];

export const taxiTiers: TaxiTier[] = [
  {
    id: 'standard-cab',
    title: 'Standard',
    waitingTime: '8 min',
    pricePerKm: '$1.60 / km',
    description: 'A calm everyday ride for quick resort transfers.',
    image: royalImagery.conciergeQuietDesk,
  },
  {
    id: 'comfort-cab',
    title: 'Comfort',
    waitingTime: '10 min',
    pricePerKm: '$2.10 / km',
    description: 'Extra space and a polished cabin for relaxed arrivals.',
    image: royalImagery.atriumFirstLight,
  },
  {
    id: 'premium-cab',
    title: 'Premium',
    waitingTime: '14 min',
    pricePerKm: '$3.40 / km',
    description: 'Executive vehicles with elevated service and privacy.',
    image: royalImagery.terraceAmberEvening,
  },
  {
    id: 'van-cab',
    title: 'Van',
    waitingTime: '18 min',
    pricePerKm: '$2.80 / km',
    description: 'Spacious transport for families, luggage, or groups.',
    image: royalImagery.suiteStarlitComfort,
  },
];

export const shuttleDays: ShuttleDay[] = [
  {
    id: 'today',
    label: 'Today',
    departures: [
      {id: 'today-0640', time: '6:40 AM', terminal: 'Terminal 1', seats: 11, platform: 'A2'},
      {id: 'today-0930', time: '9:30 AM', terminal: 'Terminal 3', seats: 7, platform: 'B1'},
      {id: 'today-1420', time: '2:20 PM', terminal: 'Terminal 1', seats: 15, platform: 'A4'},
      {id: 'today-1845', time: '6:45 PM', terminal: 'Terminal 3', seats: 5, platform: 'C2'},
    ],
  },
  {
    id: 'tomorrow',
    label: 'Tomorrow',
    departures: [
      {id: 'tomorrow-0710', time: '7:10 AM', terminal: 'Terminal 1', seats: 13, platform: 'A1'},
      {id: 'tomorrow-1035', time: '10:35 AM', terminal: 'Terminal 3', seats: 9, platform: 'B3'},
      {id: 'tomorrow-1515', time: '3:15 PM', terminal: 'Terminal 1', seats: 18, platform: 'A5'},
      {id: 'tomorrow-2010', time: '8:10 PM', terminal: 'Terminal 3', seats: 6, platform: 'C1'},
    ],
  },
  {
    id: 'day-after',
    label: 'Day After Tomorrow',
    departures: [
      {id: 'after-0655', time: '6:55 AM', terminal: 'Terminal 1', seats: 14, platform: 'A3'},
      {id: 'after-1140', time: '11:40 AM', terminal: 'Terminal 3', seats: 8, platform: 'B2'},
      {id: 'after-1625', time: '4:25 PM', terminal: 'Terminal 1', seats: 16, platform: 'A6'},
      {id: 'after-2115', time: '9:15 PM', terminal: 'Terminal 3', seats: 4, platform: 'C3'},
    ],
  },
];

export const defaultStayMemory: StayMemory = {
  onboardingComplete: false,
  doNotDisturb: false,
  roomAccessRequest: false,
  emergencyConciergeRequest: false,
  featuredEventId: 'canadian-cellar-selection',
  conciergeRequests: [],
  roomClimate: {
    currentTemperature: 22,
    desiredTemperature: 21,
    mode: 'Cool',
    fanSpeed: 'Auto',
    turnOnTimer: 'Now',
    turnOffTimer: 'None',
  },
  roomLighting: {
    power: true,
    brightness: 72,
    mode: 'Evening',
    turnOnTimer: 'Now',
    turnOffTimer: '11:30 PM',
  },
  taxiSelections: [],
  taxiBookings: [],
  scheduledTaxi: null,
  airportShuttleFavorites: [],
};
