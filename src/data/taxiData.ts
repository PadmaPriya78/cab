import type { TripCategory } from '../utils/fareCalculator';

export const PICKUP_LOCATIONS: string[] = [
  'Coimbatore Airport (CJB)',
  'Coimbatore Junction Railway Station (CBE)',
  'Gandhipuram Central Bus Stand',
  'RS Puram',
  'Peelamedu / TIDEL Park',
  'Saravanampatti / IT Corridor',
  'Ukkadam Bus Stand',
  'Singanallur',
  'Eachanari / Malumichampatti',
  'Vadavalli / Marudhamalai Road',
  'Thudiyalur / Mettupalayam Road',
  'Kovaipudur',
  'Podanur',
  'Chinthamani / Collectorate',
  'Custom Location in Coimbatore',
];

export interface DestinationOption {
  label: string;
  distanceKm: number;
  category: TripCategory;
  duration: string;
  exactSedan?: number;
  exactSuv?: number;
}

export const DESTINATION_OPTIONS: DestinationOption[] = [
  { label: 'Ooty / Nilgiris', distanceKm: 88, category: 'hillstation', duration: '3.0 Hrs', exactSedan: 3300, exactSuv: 4500 },
  { label: 'Coonoor / Nilgiris', distanceKm: 70, category: 'hillstation', duration: '2.5 Hrs', exactSedan: 2700 },
  { label: 'Isha Yoga Center (Adiyogi)', distanceKm: 32, category: 'local', duration: '1.0 Hr', exactSedan: 1100, exactSuv: 1600 },
  { label: 'Kodaikanal Lake', distanceKm: 175, category: 'hillstation', duration: '4.5 Hrs', exactSedan: 5900, exactSuv: 7800 },
  { label: 'Valparai Hill Station', distanceKm: 105, category: 'hillstation', duration: '3.5 Hrs', exactSedan: 3800, exactSuv: 5200 },
  { label: 'Pollachi Town', distanceKm: 45, category: 'outstation', duration: '1.0 Hr', exactSedan: 1700, exactSuv: 2400 },
  { label: 'Tiruppur / Garment Hub', distanceKm: 55, category: 'outstation', duration: '1.2 Hrs', exactSedan: 2000 },
  { label: 'Palani Murugan Temple', distanceKm: 105, category: 'outstation', duration: '2.5 Hrs', exactSedan: 3500, exactSuv: 4800 },
  { label: 'Munnar (Kerala)', distanceKm: 160, category: 'hillstation', duration: '4.5 Hrs', exactSedan: 5400, exactSuv: 7200 },
  { label: 'Siruvani & Marudhamalai', distanceKm: 36, category: 'local', duration: '1.0 Hr', exactSedan: 1200, exactSuv: 1800 },
  { label: 'Salem / Yercaud', distanceKm: 165, category: 'outstation', duration: '3.0 Hrs', exactSedan: 5300, exactSuv: 7000 },
  { label: 'Mysore Palace', distanceKm: 200, category: 'outstation', duration: '5.0 Hrs', exactSedan: 6300, exactSuv: 8500 },
  { label: 'Bangalore City', distanceKm: 365, category: 'outstation', duration: '6.5 Hrs', exactSedan: 11300 },
  { label: 'Madurai', distanceKm: 215, category: 'outstation', duration: '4.5 Hrs' },
  { label: 'Trichy', distanceKm: 210, category: 'outstation', duration: '4.2 Hrs' },
  { label: 'Gandhipuram / RS Puram (Airport Drop)', distanceKm: 12, category: 'airport', duration: '25 Min', exactSedan: 500 },
  { label: 'Custom Destination', distanceKm: 50, category: 'outstation', duration: 'Estimate' },
];

export interface PopularRoute {
  id: string;
  from: string;
  to: string;
  /** Matches DestinationOption.label so BookingModal preserves exact route overrides */
  destinationLabel: string;
  category: TripCategory;
  distanceKm: number;
  duration: string;
  exactSedanOverride: number;
  exactSuvOverride?: number;
  fareType: string;
  popular: boolean;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  { id: 'r1', from: 'Coimbatore Airport (CJB)', to: 'Ooty (Nilgiris)', destinationLabel: 'Ooty / Nilgiris', category: 'hillstation', distanceKm: 88, duration: '3.0 Hrs', exactSedanOverride: 3300, exactSuvOverride: 4500, fareType: 'All-in (Hills & Toll)', popular: true },
  { id: 'r2', from: 'Coimbatore City', to: 'Isha Yoga Center (Adiyogi)', destinationLabel: 'Isha Yoga Center (Adiyogi)', category: 'local', distanceKm: 32, duration: '1.0 Hr', exactSedanOverride: 1100, exactSuvOverride: 1600, fareType: 'All-in (City Border Incl.)', popular: true },
  { id: 'r3', from: 'Coimbatore Junction', to: 'Pollachi Town', destinationLabel: 'Pollachi Town', category: 'outstation', distanceKm: 45, duration: '1.0 Hr', exactSedanOverride: 1700, exactSuvOverride: 2400, fareType: 'Fixed One-Way Price', popular: true },
  { id: 'r4', from: 'Coimbatore Airport (CJB)', to: 'Valparai Hill Station', destinationLabel: 'Valparai Hill Station', category: 'hillstation', distanceKm: 105, duration: '3.5 Hrs', exactSedanOverride: 3800, exactSuvOverride: 5200, fareType: 'All-in (Hills & Toll)', popular: true },
  { id: 'r5', from: 'Coimbatore Airport (CJB)', to: 'Kodaikanal Lake', destinationLabel: 'Kodaikanal Lake', category: 'hillstation', distanceKm: 175, duration: '4.5 Hrs', exactSedanOverride: 5900, exactSuvOverride: 7800, fareType: 'All-in (Hills & Toll)', popular: true },
  { id: 'r6', from: 'Coimbatore Airport (CJB)', to: 'Gandhipuram / RS Puram', destinationLabel: 'Gandhipuram / RS Puram (Airport Drop)', category: 'airport', distanceKm: 12, duration: '25 Min', exactSedanOverride: 500, fareType: 'Airport Express Flat Rate', popular: true },
  { id: 'r7', from: 'Coimbatore', to: 'Coonoor (Nilgiris)', destinationLabel: 'Coonoor / Nilgiris', category: 'hillstation', distanceKm: 70, duration: '2.5 Hrs', exactSedanOverride: 2700, fareType: 'All-in (Hills & Toll)', popular: false },
  { id: 'r8', from: 'Coimbatore', to: 'Tiruppur', destinationLabel: 'Tiruppur / Garment Hub', category: 'outstation', distanceKm: 55, duration: '1.2 Hrs', exactSedanOverride: 2000, fareType: 'Fixed One-Way Price', popular: false },
  { id: 'r9', from: 'Coimbatore', to: 'Palani Murugan Temple', destinationLabel: 'Palani Murugan Temple', category: 'outstation', distanceKm: 105, duration: '2.5 Hrs', exactSedanOverride: 3500, exactSuvOverride: 4800, fareType: 'Fixed One-Way Price', popular: false },
  { id: 'r10', from: 'Coimbatore', to: 'Munnar (Kerala)', destinationLabel: 'Munnar (Kerala)', category: 'hillstation', distanceKm: 160, duration: '4.5 Hrs', exactSedanOverride: 5400, exactSuvOverride: 7200, fareType: 'All-in (Hills & Toll)', popular: false },
  { id: 'r11', from: 'Coimbatore', to: 'Salem', destinationLabel: 'Salem / Yercaud', category: 'outstation', distanceKm: 165, duration: '3.0 Hrs', exactSedanOverride: 5300, exactSuvOverride: 7000, fareType: 'Fixed One-Way Price', popular: false },
  { id: 'r12', from: 'Coimbatore', to: 'Mysore Palace', destinationLabel: 'Mysore Palace', category: 'outstation', distanceKm: 200, duration: '5.0 Hrs', exactSedanOverride: 6300, exactSuvOverride: 8500, fareType: 'Fixed One-Way Price', popular: false },
  { id: 'r13', from: 'Coimbatore', to: 'Bangalore City', destinationLabel: 'Bangalore City', category: 'outstation', distanceKm: 365, duration: '6.5 Hrs', exactSedanOverride: 11300, fareType: 'Fixed One-Way Price', popular: false },
];

export interface HourlyPackage {
  id: string;
  hours: number;
  freeKm: number;
  basePrice: number;
  recommendedFor: string;
  popular?: boolean;
}

export const HOURLY_PACKAGES: HourlyPackage[] = [
  { id: 'hr-2', hours: 2, freeKm: 20, basePrice: 700, recommendedFor: 'Ideal for quick errands, hospital visits, or an airport pickup with a brief wait.' },
  { id: 'hr-4', hours: 4, freeKm: 40, basePrice: 1400, recommendedFor: 'Great for RS Puram shopping stops, Cross Cut Road, or back-to-back TIDEL Park meetings.', popular: true },
  { id: 'hr-8', hours: 8, freeKm: 80, basePrice: 2800, recommendedFor: 'Easy full-day outing around Marudhamalai, Perur Temple, and Isha Yoga Center.' },
  { id: 'hr-12', hours: 12, freeKm: 120, basePrice: 4200, recommendedFor: 'Best for full-day family trips, weddings, or client site visits to Tiruppur or Pollachi.' },
];

export interface FleetVehicle {
  id: 'sedan' | 'suv' | 'crysta_hycross' | 'tempo_urbania';
  name: string;
  category: string;
  seats: number;
  luggage: number;
  tag: string;
  rateLabel: string;
  recommendedFor: string;
  features: string[];
  isSpecialFleet?: boolean;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'sedan',
    name: 'Executive Sedan',
    category: 'Swift Dzire / Toyota Etios',
    seats: 4,
    luggage: 3,
    tag: 'Everyday Favourite',
    rateLabel: '₹30 / km',
    recommendedFor: 'Smooth, quiet rides for solo flyers, couples, and small families heading across town or down the highway.',
    features: ['Roomy Luggage Trunk', 'Fast-Cooling AC', 'Comfortable Rear Seating', 'Well-Maintained Suspension'],
  },
  {
    id: 'suv',
    name: 'Prime SUV',
    category: 'Ertiga / Scorpio / 6–7 Seater',
    seats: 6,
    luggage: 4,
    tag: 'Best for Hills',
    rateLabel: '6–7 Seater Comfort',
    recommendedFor: 'Extra legroom and steady uphill pull for Ooty, Kodaikanal, Valparai, and family getaway bags.',
    features: ['Relaxed 6–7 Seats', 'Rear AC Vents', 'Generous Ground Clearance', 'Confident Ghat Climbing'],
  },
  {
    id: 'crysta_hycross',
    name: 'Innova Crysta / Hycross',
    category: 'Luxury MPV',
    seats: 7,
    luggage: 5,
    tag: 'Custom Quote',
    rateLabel: 'Call for Best Price',
    recommendedFor: 'Executive pickups, multi-day South India tours, and travellers who prefer plush captain seats.',
    features: ['Plush Captain Chairs', 'Multi-Zone Climate AC', 'Extra Suitcase Space', 'Priority Dispatch Desk'],
    isSpecialFleet: true,
  },
  {
    id: 'tempo_urbania',
    name: 'Force Urbania / Tempo Traveller',
    category: 'Executive Minibus',
    seats: 12,
    luggage: 10,
    tag: 'Group Travel',
    rateLabel: 'Group Package Rate',
    recommendedFor: 'Keep everyone together for corporate offsites, family pilgrimages, and wedding guest shuttles.',
    features: ['Wide Reclining Seats', 'High-Output Cabin AC', 'Soft Cabin Lighting', 'Tailored Group Quote'],
    isSpecialFleet: true,
  },
];

export interface ServiceStandard {
  title: string;
  description: string;
}

export const SERVICE_STANDARDS: ServiceStandard[] = [
  {
    title: 'Upfront Round-Figure Pricing',
    description: 'You see the exact fare before you step inside — rounded cleanly to the nearest ₹100 with zero peak-hour spikes.',
  },
  {
    title: 'Handpicked Clean Fleet',
    description: 'Spotless Dzire & Etios sedans for daily runs, Ertiga SUVs for hill roads, plus Innova Crysta & Urbania on a quick call.',
  },
  {
    title: 'Local Ghat Specialists',
    description: 'Steady, patient drivers who handle the 36 bends to Ooty and 40 hairpins to Valparai every week without jarring brakes.',
  },
  {
    title: 'Easy Hourly City Plans',
    description: 'Book a cab for 2, 4, 8, or 12 hours with included kilometres — perfect for errands, temples, or multiple business stops.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I pay a fixed rate or a running meter?',
    answer: 'Every quote on our site is a flat upfront fare calculated transparently (₹30/km + base fare + ghat charge on hill routes, rounded up to the nearest ₹100). There are no ticking meters or surprise rain/weekend surges.',
  },
  {
    question: 'Is the hill station ghat charge already added?',
    answer: 'Yes. Routes like Ooty, Coonoor, Valparai, Kodaikanal, and Munnar already include the ₹300 mountain charge right inside the displayed fare so you can plan your budget clearly.',
  },
  {
    question: 'How do hourly rentals work inside Coimbatore?',
    answer: 'Choose a 2, 4, 8, or 12-hour slot at ₹350/hour with 10 free km per hour (20, 40, 80, or 120 km included). Your driver stays with you across shopping stops, clinic visits, temples, or meetings.',
  },
  {
    question: 'What cars can I book right away?',
    answer: 'Our instant calculator prices Executive Sedans (Swift Dzire / Toyota Etios) and Prime SUVs (Ertiga / Scorpio 6–7 seaters). Need an Innova Crysta, Hycross, or Force Urbania? Give us a call and we will share a tailored quote immediately.',
  },
  {
    question: 'What if my flight into Coimbatore Airport (CJB) lands late?',
    answer: 'Share your flight number when calling, messaging on WhatsApp, or emailing us. We track arrivals and keep your driver ready at the CJB exit gate without extra stress.',
  },
  {
    question: 'How quickly can I confirm or reschedule a ride?',
    answer: 'Reach our 24×7 desk directly on a normal phone call, WhatsApp chat, or Gmail. Free cancellation and easy rescheduling are available up to 3 hours before pickup.',
  },
];

export const FEATURED_DESTINATION_IMAGES: Record<string, string> = {
  ooty: '/images/dest-ooty-real.jpg',
  adiyogi: '/images/dest-adiyogi-real.jpg',
  valparai: '/images/dest-valparai.jpg',
  kodaikanal: '/images/dest-kodaikanal-real.jpg',
  munnar: '/images/dest-munnar-real.jpg',
  yercaud: '/images/dest-ooty.jpg',
  pollachi: '/images/dest-pollachi-real.jpg',
  palani: '/images/dest-palani-real.jpg',
  siruvani: '/images/dest-siruvani-real.jpg',
  mysore: '/images/dest-mysore-real.jpg',
};
