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
  category: TripCategory;
  distanceKm: number;
  duration: string;
  exactSedanOverride: number;
  fareType: string;
  popular: boolean;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  { id: 'r1', from: 'Coimbatore Airport (CJB)', to: 'Ooty (Nilgiris)', category: 'hillstation', distanceKm: 88, duration: '3.0 Hrs', exactSedanOverride: 3300, fareType: 'All Inclusive (Hills & Toll)', popular: true },
  { id: 'r2', from: 'Coimbatore City', to: 'Isha Yoga Center (Adiyogi)', category: 'local', distanceKm: 32, duration: '1.0 Hr', exactSedanOverride: 1100, fareType: 'All Inclusive (Out of City Charge Incl.)', popular: true },
  { id: 'r3', from: 'Coimbatore Junction', to: 'Pollachi Town', category: 'outstation', distanceKm: 45, duration: '1.0 Hr', exactSedanOverride: 1700, fareType: 'Fixed One-Way Fare', popular: true },
  { id: 'r4', from: 'Coimbatore Airport (CJB)', to: 'Valparai Hill Station', category: 'hillstation', distanceKm: 105, duration: '3.5 Hrs', exactSedanOverride: 3800, fareType: 'All Inclusive (Hills & Toll)', popular: true },
  { id: 'r5', from: 'Coimbatore Airport (CJB)', to: 'Kodaikanal Lake', category: 'hillstation', distanceKm: 175, duration: '4.5 Hrs', exactSedanOverride: 5900, fareType: 'All Inclusive (Hills & Toll)', popular: true },
  { id: 'r6', from: 'Coimbatore Airport (CJB)', to: 'Gandhipuram / RS Puram', category: 'airport', distanceKm: 12, duration: '25 Min', exactSedanOverride: 500, fareType: 'Fixed Airport Transfer', popular: true },
  { id: 'r7', from: 'Coimbatore', to: 'Coonoor (Nilgiris)', category: 'hillstation', distanceKm: 70, duration: '2.5 Hrs', exactSedanOverride: 2700, fareType: 'All Inclusive (Hills & Toll)', popular: false },
  { id: 'r8', from: 'Coimbatore', to: 'Tiruppur', category: 'outstation', distanceKm: 55, duration: '1.2 Hrs', exactSedanOverride: 2000, fareType: 'Fixed One-Way Fare', popular: false },
  { id: 'r9', from: 'Coimbatore', to: 'Palani Murugan Temple', category: 'outstation', distanceKm: 105, duration: '2.5 Hrs', exactSedanOverride: 3500, fareType: 'Fixed One-Way Fare', popular: false },
  { id: 'r10', from: 'Coimbatore', to: 'Munnar (Kerala)', category: 'hillstation', distanceKm: 160, duration: '4.5 Hrs', exactSedanOverride: 5400, fareType: 'All Inclusive (Hills & Toll)', popular: false },
  { id: 'r11', from: 'Coimbatore', to: 'Salem', category: 'outstation', distanceKm: 165, duration: '3.0 Hrs', exactSedanOverride: 5300, fareType: 'Fixed One-Way Fare', popular: false },
  { id: 'r12', from: 'Coimbatore', to: 'Mysore Palace', category: 'outstation', distanceKm: 200, duration: '5.0 Hrs', exactSedanOverride: 6300, fareType: 'Fixed One-Way Fare', popular: false },
  { id: 'r13', from: 'Coimbatore', to: 'Bangalore City', category: 'outstation', distanceKm: 365, duration: '6.5 Hrs', exactSedanOverride: 11300, fareType: 'Fixed One-Way Fare', popular: false },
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
  { id: 'hr-2', hours: 2, freeKm: 20, basePrice: 700, recommendedFor: 'Quick city visits, doctor appointments, or airport pick & drop with short waiting.' },
  { id: 'hr-4', hours: 4, freeKm: 40, basePrice: 1400, recommendedFor: 'Shopping in RS Puram & Cross Cut Road, or business meetings at TIDEL Park.', popular: true },
  { id: 'hr-8', hours: 8, freeKm: 80, basePrice: 2800, recommendedFor: 'Full-day city tour covering Marudhamalai Temple & Isha Yoga Center.' },
  { id: 'hr-12', hours: 12, freeKm: 120, basePrice: 4200, recommendedFor: 'Extended city exploration or industrial site visits to Tiruppur / Pollachi.' },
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
    tag: 'Most Popular',
    rateLabel: '₹30 / km',
    recommendedFor: 'Comfortable family journeys, airport transfers & smooth highway outstation trips.',
    features: ['Spacious Boot Space', 'Chilled Air Conditioning', 'Ample Legroom', 'Smooth Highway Ride'],
  },
  {
    id: 'suv',
    name: 'Prime SUV',
    category: 'Ertiga / Scorpio / 6–7 Seater',
    seats: 6,
    luggage: 4,
    tag: 'Hill Station Choice',
    rateLabel: '6–7 Seater Comfort',
    recommendedFor: 'Hill station tours (Ooty / Kodaikanal / Valparai), group trips & mountain roads.',
    features: ['Comfortable 6–7 Seater', 'Dual AC Climate Control', 'High Ground Clearance', 'Mountain Climbing Power'],
  },
  {
    id: 'crysta_hycross',
    name: 'Innova Crysta / Hycross',
    category: 'Luxury MPV',
    seats: 7,
    luggage: 5,
    tag: 'Call for Best Rates',
    rateLabel: 'Custom Desk Quote',
    recommendedFor: 'VIP corporate guests, family vacationers & luxury long-distance travel.',
    features: ['Captain Seat Layout', 'Dual Blowers AC', 'Extra Luggage Capacity', 'Direct Call Priority'],
    isSpecialFleet: true,
  },
  {
    id: 'tempo_urbania',
    name: 'Force Urbania / Tempo Traveller',
    category: 'Executive Minibus',
    seats: 12,
    luggage: 10,
    tag: 'Group Booking',
    rateLabel: 'Custom Group Rate',
    recommendedFor: 'Group tours, office outings, pilgrimage & wedding guest transfers.',
    features: ['Pushback Recliner Seats', 'High Capacity AC Unit', 'LED Ambient Lighting', 'Custom Group Quotation'],
    isSpecialFleet: true,
  },
];

export interface ServiceStandard {
  title: string;
  description: string;
}

export const SERVICE_STANDARDS: ServiceStandard[] = [
  {
    title: 'Guaranteed Fixed Fares',
    description: 'Every route has a clear, upfront rounded final rate. Zero surge multipliers, zero meter surprises, zero hidden extras.',
  },
  {
    title: 'Focused Sedan & SUV Fleet',
    description: 'Well-maintained Swift Dzire / Etios Sedans and 6–7 Seater SUVs. Larger luxury fleets (Innova Crysta, Urbania) on direct call.',
  },
  {
    title: 'Veteran Hill Station Drivers',
    description: 'Trained drivers who know every bend of the 36 hairpins to Ooty, 40 hairpins to Valparai, and Western Ghats routes.',
  },
  {
    title: 'Flexible Hourly City Rentals',
    description: 'Simple 2, 4, 8, and 12-hour packages with free kilometers included for shopping, meetings, temples, and errands.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are your taxi fares fixed or metered?',
    answer: 'All our fares are 100% fixed upfront using a transparent formula (₹30/km + base fare + ghat charge where applicable, rounded up to the nearest ₹100). What you see is what you pay — with zero surprise meter increments or surge pricing.',
  },
  {
    question: 'Are there any extra charges for hill station trips?',
    answer: 'No surprises! All hill station routes (Ooty, Coonoor, Valparai, Kodaikanal, Munnar, Yercaud) already include the ₹300 ghat charge in the final displayed fare.',
  },
  {
    question: 'How do local hourly rentals work in Coimbatore?',
    answer: 'We offer 2, 4, 8, and 12-hour packages at ₹350/hour with 10 free km per hour included (20, 40, 80, and 120 km). You can keep the cab with you for shopping, temple visits, business meetings, or multiple stops.',
  },
  {
    question: 'Which vehicle categories can I book?',
    answer: 'Online instant fare calculation covers Executive Sedans (Swift Dzire / Toyota Etios) and Prime SUVs (Ertiga / Scorpio 6–7 Seaters). For Toyota Innova Crysta, Hycross, or Force Urbania Tempo Travellers, call us directly for best custom rates.',
  },
  {
    question: 'How do I book an airport pickup at Coimbatore Airport (CJB)?',
    answer: 'Use the instant calculator above, click "Book This Ride", or reach us directly via Call, WhatsApp, or Email with your flight number. Our driver will wait at the CJB arrival gate — even if your flight is delayed.',
  },
  {
    question: 'Can I change my contact details (phone / email) later?',
    answer: 'Yes! All phone, WhatsApp, email, and fare settings live in one single file (src/config/siteConfig.ts) and can also be previewed live using the "Demo Settings" button in the footer.',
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
