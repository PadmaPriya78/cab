import type { FareRatesConfig } from '../config/siteConfig';

export type TripCategory = 'local' | 'airport' | 'outstation' | 'hillstation';
export type VehicleClass = 'sedan' | 'suv';
export type TripMode = 'oneway' | 'roundtrip' | 'hourly';

export interface FareBreakdown {
  distanceKm: number;
  effectiveKm: number;
  ratePerKm: number;
  distanceCost: number;
  baseFare: number;
  hillCharge: number;
  rawSubtotal: number;
  roundedTotal: number;
  roundingAdjustment: number;
  isFixedRouteOverride: boolean;
  tripMode: TripMode;
  category: TripCategory;
  vehicle: VehicleClass;
  hourlyHours?: number;
  hourlyFreeKm?: number;
}

/**
 * Exact fare calculation formula from taxikaaran.vercel.app:
 * - Rate per km (Sedan): ₹30/km
 * - Local / Airport base fare: ₹100
 * - Outstation / Hill Station base fare: ₹300
 * - Hill Station ghat charge: ₹300
 * - Final fare rounded UP to the nearest ₹100
 *   Formula: ceil((effectiveKm * 30 + baseFare + hillCharge) / 100) * 100
 *
 * Verified against all 13 routes on taxikaaran.vercel.app:
 * - Ooty (88 km, hill): 88*30 + 300 + 300 = 3240 -> ₹3,300
 * - Isha / Adiyogi (32 km, local): 32*30 + 100 = 1060 -> ₹1,100
 * - Pollachi (45 km, outstation): 45*30 + 300 = 1650 -> ₹1,700
 * - Valparai (105 km, hill): 105*30 + 300 + 300 = 3750 -> ₹3,800
 * - Kodaikanal (175 km, hill): 175*30 + 300 + 300 = 5850 -> ₹5,900
 * - Airport to Gandhipuram (12 km, airport): 12*30 + 100 = 460 -> ₹500
 * - Coonoor (70 km, hill): 70*30 + 300 + 300 = 2700 -> ₹2,700
 * - Tiruppur (55 km, outstation): 55*30 + 300 = 1950 -> ₹2,000
 * - Palani (105 km, outstation): 105*30 + 300 = 3450 -> ₹3,500
 * - Munnar (160 km, hill): 160*30 + 300 + 300 = 5400 -> ₹5,400
 * - Salem (165 km, outstation): 165*30 + 300 = 5250 -> ₹5,300
 * - Mysore (200 km, outstation): 200*30 + 300 = 6300 -> ₹6,300
 * - Bangalore (365 km, outstation): 365*30 + 300 = 11250 -> ₹11,300
 * - Siruvani (36 km, local/spiritual): 36*30 + 100 = 1180 -> ₹1,200
 */
export function calculateTripFare(params: {
  distanceKm: number;
  category: TripCategory;
  vehicle: VehicleClass;
  tripMode: TripMode;
  rates: FareRatesConfig;
  exactSedanOneWayOverride?: number;
  exactSuvOneWayOverride?: number;
  hourlyHours?: number;
}): FareBreakdown {
  const {
    distanceKm,
    category,
    vehicle,
    tripMode,
    rates,
    exactSedanOneWayOverride,
    exactSuvOneWayOverride,
    hourlyHours = 4,
  } = params;

  const roundUnit = Math.max(1, rates.roundUpTo || 100);
  const roundUp = (val: number) => Math.ceil(val / roundUnit) * roundUnit;

  // Hourly Rental Packages: ₹350/hour with 10 free km per hour
  if (tripMode === 'hourly') {
    const safeHours = Math.max(1, hourlyHours);
    const total = safeHours * rates.hourlyRatePerHour;
    const freeKm = safeHours * rates.hourlyFreeKmPerHour;
    const suvTotal =
      vehicle === 'suv' ? roundUp(total * rates.suvMultiplier) : total;

    return {
      distanceKm: freeKm,
      effectiveKm: freeKm,
      ratePerKm: rates.hourlyRatePerHour / rates.hourlyFreeKmPerHour,
      distanceCost: total,
      baseFare: 0,
      hillCharge: 0,
      rawSubtotal: vehicle === 'suv' ? total * rates.suvMultiplier : total,
      roundedTotal: suvTotal,
      roundingAdjustment:
        suvTotal - (vehicle === 'suv' ? total * rates.suvMultiplier : total),
      isFixedRouteOverride: false,
      tripMode,
      category: 'local',
      vehicle,
      hourlyHours: safeHours,
      hourlyFreeKm: freeKm,
    };
  }

  const safeKm = Math.max(1, Math.round(distanceKm));
  const effectiveKm = tripMode === 'roundtrip' ? safeKm * 2 : safeKm;
  const isLocalOrAirport = category === 'local' || category === 'airport';
  const isHill = category === 'hillstation';

  const baseFare = isLocalOrAirport
    ? rates.localBaseFare
    : rates.outstationBaseFare;
  const hillCharge = isHill ? rates.hillStationCharge : 0;

  const sedanDistanceCost = effectiveKm * rates.sedanRatePerKm;
  const sedanRaw = sedanDistanceCost + baseFare + hillCharge;
  const sedanRounded = roundUp(sedanRaw);

  if (vehicle === 'sedan') {
    const isOverride =
      tripMode === 'oneway' && typeof exactSedanOneWayOverride === 'number';
    const finalTotal = isOverride ? exactSedanOneWayOverride : sedanRounded;
    return {
      distanceKm: safeKm,
      effectiveKm,
      ratePerKm: rates.sedanRatePerKm,
      distanceCost: sedanDistanceCost,
      baseFare,
      hillCharge,
      rawSubtotal: sedanRaw,
      roundedTotal: finalTotal,
      roundingAdjustment: finalTotal - sedanRaw,
      isFixedRouteOverride: isOverride,
      tripMode,
      category,
      vehicle,
    };
  }

  // Prime SUV
  const isSuvOverride =
    tripMode === 'oneway' && typeof exactSuvOneWayOverride === 'number';
  const suvRaw = isSuvOverride
    ? exactSuvOneWayOverride
    : sedanRounded * rates.suvMultiplier;
  const suvRounded = isSuvOverride ? exactSuvOneWayOverride : roundUp(suvRaw);

  return {
    distanceKm: safeKm,
    effectiveKm,
    ratePerKm: Math.round(rates.sedanRatePerKm * rates.suvMultiplier),
    distanceCost: Math.round(sedanDistanceCost * rates.suvMultiplier),
    baseFare: Math.round(baseFare * rates.suvMultiplier),
    hillCharge: Math.round(hillCharge * rates.suvMultiplier),
    rawSubtotal: suvRaw,
    roundedTotal: suvRounded,
    roundingAdjustment: suvRounded - suvRaw,
    isFixedRouteOverride: isSuvOverride,
    tripMode,
    category,
    vehicle,
  };
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
