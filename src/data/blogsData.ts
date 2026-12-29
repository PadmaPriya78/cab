export interface BlogSection {
  sectionTitle: string;
  paragraphs: string[];
  bulletPoints?: string[];
  highlightQuote?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  tags: string[];
  relatedDestinationId?: string;
  content: BlogSection[];
}

export const BLOGS_DATA: BlogPost[] = [
  {
    id: 'coimbatore-airport-to-ooty-taxi-guide',
    slug: 'coimbatore-airport-to-ooty-taxi-guide',
    title: 'Landing at CJB? A Practical Cab Planner for Reaching Ooty Comfortably',
    excerpt:
      'Pick the right hill road (Coonoor vs Kotagiri), time your departure to skip mist and traffic, and decide whether a Sedan or SUV suits your bags and group.',
    category: 'Trip Planner',
    readTime: '5 min read',
    date: 'April 2026',
    author: 'ABI CARS Route Desk',
    authorRole: 'Hill-Station Dispatch Lead',
    tags: ['CJB Airport', 'Ooty Drive', 'Nilgiris', 'Ghat Tips'],
    relatedDestinationId: 'ooty',
    content: [
      {
        sectionTitle: 'Skip the Transfers Straight Out of CJB',
        paragraphs: [
          'For anyone flying into Tamil Nadu for a Nilgiris break, Coimbatore Airport (CJB) puts you closer to the hills than any other major hub — roughly 88 km from Ooty town.',
          'Stepping straight from arrivals into a pre-arranged AC cab saves you the hassle of lugging suitcases across bus stands or timing connections at Mettupalayam. Your family rides door to door at your own pace, with quick tea breaks whenever you want them.',
        ],
      },
      {
        sectionTitle: 'Two Roads Up the Hills: Which One Fits Your Day?',
        paragraphs: [
          'Most first-time travellers take the classic Mettupalayam → Coonoor stretch (NH 181), climbing all 36 hairpin turns past Kallar orchards and scenic valley drops.',
          'On busy summer weekends or festival mornings, though, our local drivers often suggest swinging onto the Kotagiri route. It feels wider, winds past quieter tea slopes, and regularly trims 30–45 minutes off holiday bottlenecks.',
        ],
        bulletPoints: [
          'Coonoor Route (88 km): Best if Sim’s Park, Dolphin’s Nose, or a quick tea stop are on your checklist.',
          'Kotagiri Route (105 km): Gentler bends and lighter weekend traffic when Coonoor backs up.',
          'Realistic Drive Time: Plan on 3 to 3.5 hours, depending on fog cover and photo stops.',
        ],
      },
      {
        sectionTitle: 'Sedan or SUV for the Climb?',
        paragraphs: [
          'A compact group of 2 or 3 with carry-on bags rides happily in a Swift Dzire or Etios — smooth handling, chilled AC, and steady suspension through tight turns.',
          'Travelling with kids, seniors, or bulky winter jackets? Step up to an Ertiga Prime SUV. You get extra breathing room, rear AC vents, and stronger low-end torque on steep inclines.',
        ],
        highlightQuote:
          'Drop your flight number when you book — we monitor landing times so your driver waits outside CJB even if the flight runs late.',
      },
      {
        sectionTitle: 'Keeping Everyone Comfortable on the Hairpins',
        paragraphs: [
          'Sharp ghat bends look dramatic in photos, but sudden braking can leave kids or first-time hill riders feeling queasy. Steady throttle, smooth steering, and gentle gear changes make a world of difference.',
          'Stick to a light breakfast before Mettupalayam, sit facing forward, and crack a window for cool eucalyptus air once you pass Kallar.',
        ],
      },
    ],
  },
  {
    id: 'visiting-isha-yoga-center-adiyogi-cab-guide',
    slug: 'visiting-isha-yoga-center-adiyogi-cab-guide',
    title: 'Isha Adiyogi Evening Visit: Best Pickup Time, Show Schedule & Return Tip',
    excerpt:
      'Time your 32 km ride from Coimbatore to the Velliangiri foothills so you catch Dhyanalinga, the sacred water tanks, and the evening laser show without scrambling for a cab home.',
    category: 'Culture & Temples',
    readTime: '4 min read',
    date: 'April 2026',
    author: 'Senthil M.',
    authorRole: 'Coimbatore Local Guide',
    tags: ['Adiyogi', 'Isha Ashram', 'Velliangiri', 'Evening Trip'],
    relatedDestinationId: 'adiyogi',
    content: [
      {
        sectionTitle: 'What the Drive West of Coimbatore Feels Like',
        paragraphs: [
          'Sitting about 32 km west of the city along Thondamuthur and Siruvani Road, the Isha campus feels worlds away from urban noise once the Velliangiri ridge rises into view.',
          'Depending on city traffic leaving Gandhipuram or Peelamedu, give yourself 50 to 65 minutes each way along tree-lined country roads and coconut farms.',
        ],
      },
      {
        sectionTitle: 'Plan Around the Sunset & Laser Show',
        paragraphs: [
          'Mornings are calm and quiet, yet late afternoon delivers the richest experience. Reaching the entrance by 3:30 PM leaves comfortable time for phone lockers, a dip at Suryakund or Chandrakund, and silent sitting beneath the Dhyanalinga dome.',
          'Around dusk, walk over to the open plaza facing the 112-foot Adiyogi sculpture. On weekends and auspicious evenings, the 14-minute Adiyogi Divya Darshanam projection lights up the face with music and storytelling starting around 7:00 PM.',
        ],
        bulletPoints: [
          'Campus Hours: Open daily from 6:00 AM to 8:00 PM.',
          'Theerthakund Access: Separate men’s and women’s tanks, usually open 7:30 AM – 7:00 PM.',
          'Evening Projection: Typically runs 7:00 PM – 7:20 PM on weekends and festival nights.',
        ],
      },
      {
        sectionTitle: 'Don’t Get Stranded After 8 PM',
        paragraphs: [
          'App-based rides are often hard to find at the foothills once the crowd leaves after dinner or the light show. Many drivers decline pickups back toward town late at night.',
          'With a wait-and-return booking, your driver stays parked on site until you finish eating and stroll back out — no cold waiting or last-minute fare haggling.',
        ],
        highlightQuote:
          'One return cab booked ahead means zero late-night scrambling for a ride back to your hotel, station, or flight.',
      },
    ],
  },
  {
    id: 'why-fixed-fare-cabs-beat-metered-taxis',
    slug: 'why-fixed-fare-cabs-beat-metered-taxis',
    title: 'Flat-Rate Rides vs Running Meters: How to Budget a South India Cab Trip',
    excerpt:
      'Why knowing one rounded figure before pickup takes the guesswork out of highway runs, rainy airport drops, and family hill-station holidays.',
    category: 'Smart Travel',
    readTime: '4 min read',
    date: 'March 2026',
    author: 'ABI CARS Ops Team',
    authorRole: 'Pricing & Dispatch',
    tags: ['Flat Fare', 'Clear Pricing', 'Road Trip Budget', 'Coimbatore'],
    content: [
      {
        sectionTitle: 'Why Highway Fares Catch Travellers Off Guard',
        paragraphs: [
          'Almost every traveller has been there: an app price jumps the moment clouds roll in, or an unfamiliar driver asks for unexpected extras at the end of a long highway drive.',
          'When you are heading to a temple town or planning a weekend holiday with family, worrying about a ticking odometer ruins the calm of the journey.',
        ],
      },
      {
        sectionTitle: 'How Our Round-Figure Fare System Works',
        paragraphs: [
          'We keep pricing simple enough to check in your head: ₹30/km for Sedans, a clear base fee (₹100 local/airport or ₹300 outstation), a ₹300 ghat charge on hill trips, and one clean upward round-off to the nearest ₹100.',
          'The number on our estimator before you book is the figure you budget for — morning rush, evening rain, or holiday weekend.',
        ],
        bulletPoints: [
          'No Peak Multipliers: Rainy nights and long weekends stay on the same honest formula.',
          'Hill Charge Upfront: Ooty, Valparai, Kodaikanal, and Munnar quotes already bake in the mountain fee.',
          'Clear Driver Handover: You get your car number and driver’s phone number before pickup.',
        ],
        highlightQuote:
          'When the fare is settled upfront, your eyes stay on the tea gardens instead of the dashboard meter.',
      },
      {
        sectionTitle: 'Easy to Verify, Easy to Trust',
        paragraphs: [
          'Whether it is a 12 km run from CJB Airport or a 365 km highway drop to Bangalore, honest math builds repeat travellers. That is why families and regular business flyers keep our desk number saved.',
        ],
      },
    ],
  },
  {
    id: 'valparai-40-hairpin-bends-safety-road-trip',
    slug: 'valparai-40-hairpin-bends-safety-road-trip',
    title: 'Driving Valparai’s 40 Hairpins: Forest Timings, Viewpoints & Safety Checklist',
    excerpt:
      'What to expect on the dramatic climb past Aliyar Dam into the Anamalai hills — where to pause for photos, wildlife etiquette, and why forest gates close by 6 PM.',
    category: 'Scenic Drives',
    readTime: '6 min read',
    date: 'March 2026',
    author: 'Prakash R.',
    authorRole: 'Senior Ghat Driver (12+ Years)',
    tags: ['Valparai', '40 Hairpins', 'Anamalai', 'Wildlife Rules'],
    relatedDestinationId: 'valparai',
    content: [
      {
        sectionTitle: 'A Climb That Doubles as the Main Attraction',
        paragraphs: [
          'Rising from the coconut plains near Pollachi up to roughly 3,500 feet, the road to Valparai packs 40 numbered hairpin bends into one unforgettable stretch of Western Ghats rainforest.',
          'Every few turns, the canopy parts to show Aliyar Dam gleaming far below like a blue mirror tucked into misty green ridges.',
        ],
      },
      {
        sectionTitle: 'Three Halts Worth Taking Your Time For',
        paragraphs: [
          'Rushing Valparai misses the point of coming. Build in short pull-overs at the classic vantage points on the way up:',
          'Around the 9th hairpin you reach Loam’s Viewpoint — easily the clearest balcony overlooking the dam reservoir. Higher up between bends 25 and 35, keep your eyes on the treetops for Lion-tailed Macaques and rocky ledges for Nilgiri Tahr.',
        ],
        bulletPoints: [
          'Bend #9 (Loam’s Viewpoint): Best morning light over Aliyar Reservoir before clouds thicken.',
          'Carver Marsh Memorial: Quiet pause honoring the planter who started Valparai’s tea estates.',
          'Monkey Falls: Roadside forest cascade near the foothills — ideal to stretch your legs.',
        ],
      },
      {
        sectionTitle: 'Forest Checkpost Rules You Need to Know',
        paragraphs: [
          'Because this route cuts through the Anamalai Tiger Reserve, checkpost staff enforce strict timing and speed rules to protect wildlife moving after dark.',
          'Private tourist entry heading uphill typically closes at 6:00 PM. Expect gentle 30 km/h cruising, zero honking near animals, and no feeding macaques along the shoulder.',
        ],
        highlightQuote:
          'Stay inside the car whenever elephants, gaur, or wild boar cross the road — patient waiting keeps both your family and the wildlife safe.',
      },
      {
        sectionTitle: 'Why Local Experience Pays Off on 40 Continuous Turns',
        paragraphs: [
          'Forty tight switchbacks test clutch control, engine braking, and awareness of buses rounding blind corners downhill. Our regular ghat drivers run this climb smoothly week after week so passengers arrive fresh instead of exhausted.',
        ],
      },
    ],
  },
];
