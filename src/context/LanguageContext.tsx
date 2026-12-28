import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ta';

const STORAGE_KEY = 'abi_cars_lang_v1';

export const TRANSLATIONS = {
  en: {
    nav: {
      fares: 'Fares & Routes',
      fleet: 'Fleet',
      itineraries: 'Itineraries',
      guides: 'Guides',
      faq: 'FAQ',
      gmail: 'Gmail',
      bookCab: 'Book a Cab',
      policies: 'Policies & Terms',
      customize: 'Customize Contact (Demo)',
      fixedBannerTitle: '100% Fixed Fares:',
      fixedBannerDesc: 'Upfront guaranteed rates with no surge pricing or hidden extras.',
      call: 'Call',
      whatsappChat: 'Chat on WhatsApp',
      bookNowBtn: 'Book a Cab Now',
    },
    hero: {
      headlinePart1: 'Book a cab with',
      headlineHighlight: 'transparent fares.',
      subtitle:
        'Reliable AC sedans & SUVs for Coimbatore city rides, Airport (CJB), Isha Yoga Center, Ooty, Valparai, Kodaikanal & outstation trips. Zero surge pricing, instant fixed fare calculator.',
      callBtn: 'Call',
      whatsapp: 'WhatsApp',
      emailUs: 'Email Us',
      statSedanLabel: 'Sedan base rate',
      statPickupValue: '~4 min',
      statPickupLabel: 'Avg. pickup',
      statDeskLabel: 'Live call desk',
      exploreLink: 'Explore 10 curated Coimbatore & South India routes',
      calcTitle: 'Instant Fare Calculator',
      calcSubtitle: 'Upfront fixed fares · No surge pricing',
      fixedBadge: 'Fixed Fare',
      oneWay: 'One-Way',
      roundTrip: 'Round Trip',
      hourly: 'Hourly',
      pickup: 'Pickup',
      dropoff: 'Drop-off',
      hourlyPkg: 'Hourly package',
      pickupDate: 'Pickup Date',
      pickupTime: 'Pickup Time',
      sedan: 'Sedan',
      suv: 'Prime SUV',
      sedanMeta: 'Dzire / Etios · 4 Seats',
      suvMeta: 'Ertiga · 6–7 Seats',
      fixedUpfront: 'Fixed Upfront Fare',
      estRoundTrip: 'Estimated Round-Trip',
      rentalPkg: 'Hr Rental Package',
      ghatIncl: 'Ghat Incl.',
      upAndDown: 'up & down',
      viewBreakdown: 'Fare breakdown',
      hideBreakdown: 'Hide breakdown',
      bookNow: 'Book Now',
      localBase: 'Local / Airport Base Fare',
      outstationBase: 'Outstation Base Fare',
      hillCharge: 'Hill Station Ghat Charge',
      subtotalRounded: 'Subtotal → Rounded up to',
      distanceLabel: 'Distance',
      oneWayDist: 'One-Way Distance',
      customPickupPh: 'Enter pickup area or landmark in Coimbatore...',
      customDestPh: 'Enter destination city or place name...',
      localCity: 'Local / City',
      airportTransfer: 'Airport Transfer',
      outstationHwy: 'Outstation Highway',
      hillStation: 'Hill Station',
    },
    quick: {
      header: 'Quick Contact',
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      chat247: 'Chat 24×7',
      gmail: 'Gmail',
      sendMail: 'Send Mail',
      editDetails: 'Edit Details',
      callShort: 'Call',
      book: 'Book',
      cab: 'Cab',
    },
    routes: {
      tag: 'Transparent Tariff Card',
      heading: 'Popular Routes & Fixed Fares',
      subtitle:
        'Guaranteed upfront rounded fares from Coimbatore. Switch between Sedan and SUV to compare exact rates instantly.',
      sedanTab: 'Sedan (4 Seats)',
      suvTab: 'Prime SUV (6–7)',
      allRoutes: 'All Routes',
      hillStations: 'Hill Stations',
      outstation: 'Outstation',
      localAirport: 'Local / Airport',
      hourlyRentals: 'Hourly Rentals',
      formulaNote: 'base · Hill charge incl. on mountain routes',
      mostBooked: 'Most Booked',
      hours: 'Hours',
      bookPackage: 'Book Package',
      colRoute: 'Route',
      colDistance: 'Distance & Time',
      colFare: 'Fixed Fare',
      colInclusions: 'Inclusions',
      colAction: 'Action',
      hillBadge: 'Hill Station · Ghat Charge Incl.',
      book: 'Book',
      showFewer: 'Show Fewer Routes',
      viewAll: 'View All',
      routesAndFares: 'Routes & Fares',
    },
    fleet: {
      tagSuffix: 'Fleet',
      heading: 'Clean, AC Cabs for Every Trip',
      subtitle:
        'From executive city transfers and airport pickups to steep Western Ghats ascents, every cab is well maintained and driven by verified local professionals.',
      baseFormula: 'base formula',
      acAvail: 'AC Cabs Available 24×7',
      verifiedBadge: 'Verified Fleet',
      seats: 'Seats',
      bags: 'Bags',
      selectBook: 'Select & Book',
      call: 'Call',
    },
    destinations: {
      tag: 'Curated Road Trips',
      heading: 'Top Destinations from Coimbatore',
      subtitle:
        'Full day-by-day itineraries, scenic stops, recommended hotels, clean restroom breaks, and fixed cab fares.',
      all10: 'All 10 Destinations',
      hillStation: 'Hill Station',
      sedanFixed: 'Sedan Fixed',
      guide: 'Guide',
      book: 'Book',
    },
    standards: {
      why: 'Why',
      heading: 'Built for Safe, Honest Travel',
      subtitle:
        'No hidden meter surprises, no surge fees — just dependable AC cabs across Coimbatore and South India.',
      guidesTag: 'Travel Advisories & Tips',
      guidesHeading: 'Coimbatore Road-Trip Guides',
      readAll: 'Read all',
      articles: 'articles',
      readGuide: 'Read Guide',
      helpdesk: 'Helpdesk',
      faqHeading: 'Frequently Asked Questions',
      ctaTag: '24×7 Dispatch · Direct Normal Call',
      ctaHeadingPrefix: 'Need an',
      ctaHeadingSuffix: 'Cab Right Now?',
      ctaDesc:
        'Tap Call below to connect directly on a normal phone call, or reach us via WhatsApp or Gmail for instant booking confirmation.',
      whatsappDispatch: 'WhatsApp Dispatch',
      requestQuote: 'Request Quote',
    },
    footer: {
      itineraries: '10 Travel Itineraries',
      guideFare: 'Guide & Fare',
      viewAll10: 'View All 10 Destinations →',
      guidesPolicies: 'Guides & Policies',
      cancellation: 'Cancellation',
      privacy: 'Privacy',
      terms: 'Terms',
      directContact: 'Direct Contact',
      whatsapp247: 'WhatsApp 24×7 Support',
      customizeBtn: 'Customize Number / Email (Demo)',
      verified: 'Verified Drivers & AC Cabs',
      demoNote: 'Demo build — edit',
      orBtn: 'or use the button above to change contact details anytime.',
    },
    booking: {
      titlePrefix: 'Book',
      subtitle: 'Direct Call, WhatsApp, or Gmail to',
      pickup: 'Pickup',
      dropoff: 'Drop-off',
      sedanTitle: 'Executive Sedan',
      suvTitle: 'Prime SUV',
      fullName: 'Full name',
      mobile: 'Mobile number',
      date: 'Date',
      time: 'Time',
      emailOpt: 'Email (opt.)',
      estFixedFare: 'Estimated Fixed Fare',
      needLuxury: 'Need Innova Crysta / Urbania?',
      whatsapp: 'WhatsApp',
      sendEmail: 'Send Gmail',
      confirm: 'Confirm Booking',
      readyTitle: 'Booking Request Ready',
      readySub: 'Thank you',
      readyDesc: 'Confirm immediately via direct call, Gmail, or WhatsApp:',
      route: 'Route',
      vehicle: 'Vehicle',
      when: 'When',
      fixedFare: 'Fixed Fare',
      callNow: 'Call Now',
      emailTo: 'Email via Gmail to',
      sendWa: 'Send on WhatsApp',
    },
    common: {
      backHome: 'Back to Home',
      backDestinations: 'Back to All Destinations',
      backGuides: 'Back to All Guides',
    },
  },
  ta: {
    nav: {
      fares: 'கட்டணம்',
      fleet: 'கார்கள்',
      itineraries: 'பயணங்கள்',
      guides: 'வழிகாட்டி',
      faq: 'கேள்விகள்',
      gmail: 'ஜிமெயில்',
      bookCab: 'கார் புக் செய்க',
      policies: 'விதிமுறைகள் & ரத்து',
      customize: 'எண் / மெயில் மாற்று (டெமோ)',
      fixedBannerTitle: '100% நிலையான கட்டணம்:',
      fixedBannerDesc: 'மறைமுகக் கட்டணம் இல்லை. முன்பே உறுதிசெய்யப்பட்ட கட்டணம்.',
      call: 'அழைக்கவும்',
      whatsappChat: 'வாட்ஸ்அப் தொடர்பு',
      bookNowBtn: 'இப்போதே கார் புக் செய்க',
    },
    hero: {
      headlinePart1: 'வெளிப்படையான கட்டணத்தில்',
      headlineHighlight: 'கார் புக் செய்க.',
      subtitle:
        'கோயம்புத்தூர் நகரப் பயணங்கள், விமான நிலையம் (CJB), ஈஷா யோகா மையம், ஊட்டி, வால்பாறை, கொடைக்கானல் மற்றும் வெளியூர் பயணங்களுக்கு நம்பகமான AC கார்கள்.',
      callBtn: 'அழைக்கவும்',
      whatsapp: 'வாட்ஸ்அப்',
      emailUs: 'மெயில் அனுப்புக',
      statSedanLabel: 'செடான் அடிப்படைக் கட்டணம்',
      statPickupValue: '~4 நிமி',
      statPickupLabel: 'சராசரி வருகை',
      statDeskLabel: 'நேரடி அழைப்பு சேவை',
      exploreLink: '10 கோயம்புத்தூர் & தென்னிந்திய பயணத் திட்டங்களைப் பார்க்க',
      calcTitle: 'உடனடி கட்டணக் கணிப்பான்',
      calcSubtitle: 'நிலையான கட்டணம் · கூடுதல் கட்டணம் இல்லை',
      fixedBadge: 'நிலையான கட்டணம்',
      oneWay: 'ஒரு வழி',
      roundTrip: 'இரு வழி',
      hourly: 'மணிநேர வாடகை',
      pickup: 'புறப்படும் இடம்',
      dropoff: 'சேரும் இடம்',
      hourlyPkg: 'மணிநேர பேக்கேஜ்',
      pickupDate: 'பயண தேதி',
      pickupTime: 'பயண நேரம்',
      sedan: 'செடான்',
      suv: 'பிரைம் SUV',
      sedanMeta: 'Dzire / Etios · 4 இருக்கை',
      suvMeta: 'Ertiga · 6–7 இருக்கை',
      fixedUpfront: 'உறுதியான நிலையான கட்டணம்',
      estRoundTrip: 'இரு வழி உத்தேச கட்டணம்',
      rentalPkg: 'மணிநேர பேக்கேஜ்',
      ghatIncl: 'மலைக்கட்டணம் உட்பட',
      upAndDown: 'போய் வர',
      viewBreakdown: 'கட்டண விவரம்',
      hideBreakdown: 'விவரத்தை மறை',
      bookNow: 'புக் செய்க',
      localBase: 'உள்ளூர் / விமான நிலையக் கட்டணம்',
      outstationBase: 'வெளியூர் அடிப்படைக் கட்டணம்',
      hillCharge: 'மலைப்பாதை கட்டணம்',
      subtotalRounded: 'கூட்டுத்தொகை → ரவுண்ட் ஆஃப்',
      distanceLabel: 'தூரம்',
      oneWayDist: 'ஒரு வழி தூரம்',
      customPickupPh: 'கோயம்புத்தூரில் புறப்படும் இடத்தை எழுதவும்...',
      customDestPh: 'சேரும் ஊர் அல்லது இடத்தை எழுதவும்...',
      localCity: 'உள்ளூர் / நகரம்',
      airportTransfer: 'விமான நிலையம்',
      outstationHwy: 'வெளியூர் நெடுஞ்சாலை',
      hillStation: 'மலைப்பகுதி',
    },
    quick: {
      header: 'உடனடி தொடர்பு',
      callNow: 'அழைக்கவும்',
      whatsapp: 'வாட்ஸ்அப்',
      chat247: '24×7 சாட்',
      gmail: 'ஜிமெயில்',
      sendMail: 'மெயில் அனுப்புக',
      editDetails: 'விவரம் மாற்று',
      callShort: 'அழை',
      book: 'புக்',
      cab: 'கார்',
    },
    routes: {
      tag: 'வெளிப்படையான கட்டண அட்டவணை',
      heading: 'பிரபல வழித்தடங்கள் & கட்டணங்கள்',
      subtitle:
        'கோயம்புத்தூரிலிருந்து நிலையான கட்டணங்கள். செடான் மற்றும் SUV கட்டணங்களை உடனே ஒப்பிட்டுப் பாருங்கள்.',
      sedanTab: 'செடான் (4 இருக்கை)',
      suvTab: 'பிரைம் SUV (6–7)',
      allRoutes: 'அனைத்து வழித்தடங்கள்',
      hillStations: 'மலைப்பகுதிகள்',
      outstation: 'வெளியூர்',
      localAirport: 'உள்ளூர் / விமானம்',
      hourlyRentals: 'மணிநேர வாடகை',
      formulaNote: 'அடிப்படைக் கட்டணம் · மலைக்கட்டணம் உட்பட',
      mostBooked: 'அதிகம் தேர்வு',
      hours: 'மணிநேரம்',
      bookPackage: 'புக் செய்க',
      colRoute: 'வழித்தடம்',
      colDistance: 'தூரம் & நேரம்',
      colFare: 'நிலையான கட்டணம்',
      colInclusions: 'உட்பட்டவை',
      colAction: 'செயல்',
      hillBadge: 'மலைப்பகுதி · மலைக்கட்டணம் உட்பட',
      book: 'புக் செய்க',
      showFewer: 'குறைவான வழித்தடங்கள்',
      viewAll: 'அனைத்தையும் பார்',
      routesAndFares: 'வழித்தடங்கள்',
    },
    fleet: {
      tagSuffix: 'கார்கள்',
      heading: 'ஒவ்வொரு பயணத்திற்கும் சுத்தமான AC கார்கள்',
      subtitle:
        'நகரப் பயணங்கள், விமான நிலையம் மற்றும் மலைப்பாதை பயணங்களுக்கு அனுபவமிக்க ஓட்டுநர்களுடன் பராமரிக்கப்பட்ட AC கார்கள்.',
      baseFormula: 'அடிப்படைக் கணக்கு',
      acAvail: '24×7 AC கார்கள் தயார்',
      verifiedBadge: 'சரிபார்க்கப்பட்ட கார்கள்',
      seats: 'இருக்கைகள்',
      bags: 'பைகள்',
      selectBook: 'தேர்வு & புக்',
      call: 'அழை',
    },
    destinations: {
      tag: 'சிறப்பு சுற்றுலாத் திட்டங்கள்',
      heading: 'கோயம்புத்தூரிலிருந்து முக்கிய இடங்கள்',
      subtitle:
        'நேரப்படி பயணத் திட்டங்கள், பார்வை இடங்கள், தங்கும் விடுதிகள், ஓய்வு இடங்கள் மற்றும் நிலையான கார் கட்டணங்கள்.',
      all10: 'அனைத்து 10 இடங்கள்',
      hillStation: 'மலைப்பகுதி',
      sedanFixed: 'செடான் கட்டணம்',
      guide: 'வழிகாட்டி',
      book: 'புக் செய்க',
    },
    standards: {
      why: 'ஏன்',
      heading: 'பாதுகாப்பான, நேர்மையான பயணத்திற்கு',
      subtitle:
        'மறைமுகக் கட்டணம் இல்லை, திடீர் விலை உயர்வு இல்லை — நம்பகமான AC கார்கள்.',
      guidesTag: 'பயண வழிகாட்டிகள் & குறிப்புகள்',
      guidesHeading: 'கோயம்புத்தூர் சாலைப் பயண வழிகாட்டிகள்',
      readAll: 'அனைத்தையும் படிக்க',
      articles: 'கட்டுரைகள்',
      readGuide: 'மேலும் படிக்க',
      helpdesk: 'உதவி மையம்',
      faqHeading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      ctaTag: '24×7 சேவை · நேரடி தொலைபேசி அழைப்பு',
      ctaHeadingPrefix: 'இப்போதே',
      ctaHeadingSuffix: 'கார் வேண்டுமா?',
      ctaDesc:
        'நேரடியாக தொலைபேசியில் அழைக்கவும் அல்லது வாட்ஸ்அப் / ஜிமெயில் மூலம் உடனடி முன்பதிவு உறுதிப்பாடு பெறவும்.',
      whatsappDispatch: 'வாட்ஸ்அப் உதவி',
      requestQuote: 'கட்டணம் கேட்க',
    },
    footer: {
      itineraries: '10 பயணத் திட்டங்கள்',
      guideFare: 'வழிகாட்டி & கட்டணம்',
      viewAll10: 'அனைத்து 10 இடங்களைப் பார்க்க →',
      guidesPolicies: 'வழிகாட்டி & விதிமுறைகள்',
      cancellation: 'ரத்து விதி',
      privacy: 'தனியுரிமை',
      terms: 'விதிமுறைகள்',
      directContact: 'நேரடித் தொடர்பு',
      whatsapp247: 'வாட்ஸ்அப் 24×7 சேவை',
      customizeBtn: 'எண் / மெயில் மாற்று (டெமோ)',
      verified: 'சரிபார்க்கப்பட்ட ஓட்டுநர்கள் & AC கார்கள்',
      demoNote: 'டெமோ பதிப்பு — மாற்ற',
      orBtn: 'அல்லது மேலுள்ள பட்டனைப் பயன்படுத்தவும்.',
    },
    booking: {
      titlePrefix: 'புக் செய்க',
      subtitle: 'நேரடி அழைப்பு, வாட்ஸ்அப் அல்லது ஜிமெயில்:',
      pickup: 'புறப்படும் இடம்',
      dropoff: 'சேரும் இடம்',
      sedanTitle: 'செடான் கார்',
      suvTitle: 'பிரைம் SUV',
      fullName: 'உங்கள் பெயர்',
      mobile: 'கைபேசி எண்',
      date: 'தேதி',
      time: 'நேரம்',
      emailOpt: 'மெயில் (விருப்பம்)',
      estFixedFare: 'உறுதியான நிலையான கட்டணம்',
      needLuxury: 'Innova Crysta / Urbania வேண்டுமா?',
      whatsapp: 'வாட்ஸ்அப்',
      sendEmail: 'ஜிமெயில் அனுப்புக',
      confirm: 'முன்பதிவை உறுதிசெய்',
      readyTitle: 'முன்பதிவு விவரம் தயார்',
      readySub: 'நன்றி',
      readyDesc: 'நேரடி அழைப்பு, ஜிமெயில் அல்லது வாட்ஸ்அப் மூலம் உறுதிப்படுத்தவும்:',
      route: 'வழித்தடம்',
      vehicle: 'வாகனம்',
      when: 'தேதி & நேரம்',
      fixedFare: 'நிலையான கட்டணம்',
      callNow: 'இப்போதே அழைக்கவும்',
      emailTo: 'ஜிமெயில் அனுப்புக:',
      sendWa: 'வாட்ஸ்அப்பில் அனுப்புக',
    },
    common: {
      backHome: 'முகப்பிற்கு திரும்ப',
      backDestinations: 'அனைத்து இடங்களுக்கும் திரும்ப',
      backGuides: 'அனைத்து வழிகாட்டிகளுக்கும் திரும்ப',
    },
  },
} as const;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (typeof TRANSLATIONS)['en'] | (typeof TRANSLATIONS)['ta'];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ta' : 'en'));

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t: TRANSLATIONS[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
