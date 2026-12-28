/**
 * =========================================================================
 * CENTRALIZED SITE CONFIGURATION — ABI CARS
 * =========================================================================
 * Edit the values below to permanently update your brand name, phone number,
 * WhatsApp number, email address, location, and fare calculation formula
 * across the entire website.
 *
 * TIP: You can also test changes live directly on the website using the
 * "Demo Settings" button in the footer or floating dock!
 * =========================================================================
 */

export interface FareRatesConfig {
  /** Base rate per kilometer for Executive Sedan (Swift Dzire / Etios) */
  sedanRatePerKm: number;
  /** Base fare for local & airport rides (Sedan) */
  localBaseFare: number;
  /** Base fare for outstation & hill station rides (Sedan) */
  outstationBaseFare: number;
  /** Extra ghat/mountain charge added for hill station routes */
  hillStationCharge: number;
  /** Multiplier applied over Sedan fare to estimate Prime SUV fare on custom routes */
  suvMultiplier: number;
  /** Round final calculated fare UP to the nearest multiple of this value (e.g. 100) */
  roundUpTo: number;
  /** Price per hour for local hourly rental packages */
  hourlyRatePerHour: number;
  /** Free kilometers included per hour for local hourly rental packages */
  hourlyFreeKmPerHour: number;
}

export interface SiteConfig {
  brandName: string;
  brandHighlight: string;
  tagline: string;
  cityLabel: string;
  /** 10-digit Indian mobile number (digits only) — demo number, change anytime */
  phoneDigits: string;
  /** Country code prefix without '+' (e.g. "91" for India) */
  countryCode: string;
  /** Primary email address for receiving booking quote inquiries — demo email, change anytime */
  email: string;
  /** Office / dispatch address shown in footer & policies */
  address: string;
  /** Operating hours label */
  hoursLabel: string;
  /** Admin passcode to unlock live Settings modal (change before production!) */
  adminPin: string;
  /** Exact fare calculation rules copied from taxikaaran.vercel.app */
  fareRates: FareRatesConfig;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'ABI',
  brandHighlight: 'CARS',
  tagline: 'Coimbatore’s Trusted Cab & Outstation Taxi Service',
  cityLabel: 'Coimbatore · Tamil Nadu',
  // Demo contact details — change directly here or live via the Footer "Demo Settings" button
  phoneDigits: '7904548478',
  countryCode: '91',
  email: 'kishore.v1663@gmail.com',
  address: 'Gandhipuram Central Bus Stand Area, Coimbatore, Tamil Nadu - 641012',
  hoursLabel: '24×7 Dispatch & Support',
  // Change this passcode before deploying publicly
  adminPin: 'abi2026',
  fareRates: {
    sedanRatePerKm: 30,
    localBaseFare: 100,
    outstationBaseFare: 300,
    hillStationCharge: 300,
    suvMultiplier: 1.35,
    roundUpTo: 100,
    hourlyRatePerHour: 350,
    hourlyFreeKmPerHour: 10,
  },
};

/** Helper to format a 10-digit number like "79045 48478" */
export function formatPhoneDisplay(phoneDigits: string): string {
  const clean = phoneDigits.replace(/\D/g, '');
  if (clean.length === 10) {
    return `${clean.slice(0, 5)} ${clean.slice(5)}`;
  }
  return phoneDigits;
}

/**
 * Helper to build a direct normal phone call tel: link.
 * Clicking directly opens the native phone dialer (no modal, no redirect).
 */
export function buildTelHref(countryCode: string, phoneDigits: string): string {
  const clean = phoneDigits.replace(/\D/g, '');
  const code = countryCode.replace(/\D/g, '') || '91';
  if (clean.length === 10) {
    return `tel:+${code}${clean}`;
  }
  return `tel:${clean}`;
}

/** Helper to build a WhatsApp wa.me link with pre-filled text */
export function buildWhatsAppHref(
  countryCode: string,
  phoneDigits: string,
  message: string
): string {
  const clean = phoneDigits.replace(/\D/g, '');
  const code = countryCode.replace(/\D/g, '') || '91';
  return `https://wa.me/${code}${clean}?text=${encodeURIComponent(message)}`;
}

/**
 * Helper to build a direct Google Mail (Gmail) web compose URL with recipient,
 * subject, and body pre-filled so clicking Email always opens Gmail instead of Outlook.
 */
export function buildMailtoHref(
  email: string,
  subject: string,
  body: string
): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email.trim(),
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}
