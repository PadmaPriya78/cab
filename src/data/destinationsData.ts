export interface ItineraryStop {
  time: string;
  title: string;
  description: string;
}

export interface SightseeingSpot {
  name: string;
  distance: string;
  description: string;
}

export interface HotelRecommendation {
  name: string;
  tier: string;
  area: string;
  highlight: string;
}

export interface RestStop {
  name: string;
  location: string;
  features: string;
}

export interface FoodSpot {
  dish: string;
  famousAt: string;
  description: string;
}

export interface DestinationGuide {
  id: string;
  name: string;
  title: string;
  tagline: string;
  distanceFromCbe: string;
  driveTime: string;
  isHillStation: boolean;
  category: string;
  fixedFareSedan: number;
  fixedFareSUV: number;
  aboutCity: string;
  highlights: string[];
  itinerary: ItineraryStop[];
  onTheWaySightseeing: SightseeingSpot[];
  niceHotels: HotelRecommendation[];
  restRoomsAndStops: RestStop[];
  favoriteFoods: FoodSpot[];
  cultureAndTips: string[];
}

export const DESTINATIONS_DATA: DestinationGuide[] = [
  {
    id: 'ooty',
    name: 'Ooty & Coonoor',
    title: 'Ooty & Coonoor Day-Trip Plan & Flat Cab Rates',
    tagline: 'Tea slopes, crisp air & 36 classic hill bends',
    distanceFromCbe: '88 KM',
    driveTime: '3.0 Hours',
    isHillStation: true,
    category: 'hillstation',
    fixedFareSedan: 3300,
    fixedFareSUV: 4500,
    aboutCity:
      'Climbing above the plains to 2,240 metres, Ooty and neighbouring Coonoor reward you with misty eucalyptus lanes, neatly combed tea gardens, heritage bungalows, and the historic Nilgiri Mountain Railway. Even a single day out of Coimbatore feels like a proper cool-weather reset.',
    highlights: [
      'Classic 36-Bend Ghat Climb',
      'Sim’s Park Stroll in Coonoor',
      'Live Tea & Chocolate Stops',
      'Views from Doddabetta Ridge',
    ],
    itinerary: [
      { time: '06:00 AM', title: 'Leave Coimbatore Early', description: 'Start from CJB Airport, your hotel, or home to beat Mettupalayam traffic and enjoy fresh morning air.' },
      { time: '07:30 AM', title: 'Tiffin Stop Near the Foothills', description: 'Pause for soft idlis, hot vadas, and strong filter coffee before the switchbacks begin.' },
      { time: '08:30 AM', title: 'Climb the 36 Hairpin Turns', description: 'Cruise smoothly past Kallar orchards and tea terraces with a short photo halt overlooking Kattery.' },
      { time: '10:30 AM', title: 'Coonoor: Sim’s Park & Dolphin’s Nose', description: 'Stretch your legs under rare hillside trees, then catch sweeping views toward Catherine Falls.' },
      { time: '01:00 PM', title: 'Unwind Over a Hill Lunch', description: 'Stop at a quiet Coonoor or Ooty dining room for regional Badaga plates or comforting South Indian meals.' },
      { time: '02:30 PM', title: 'Tea Factory & Fresh Chocolates', description: 'Watch leaves turn into cup-ready Nilgiri tea and pick up small-batch dark chocolates for home.' },
      { time: '04:30 PM', title: 'Ooty Lake & Botanical Garden', description: 'Take a relaxed boat loop across the lake or wander the terraced lawns before dusk cools down.' },
      { time: '06:30 PM', title: 'Resort Drop or Ride Back Down', description: 'Check in at your hill stay or descend comfortably back to Coimbatore with steady engine braking.' },
    ],
    onTheWaySightseeing: [
      { name: 'Kallar Horticulture Farm', distance: '38 KM from CBE', description: 'Quiet government orchard filled with tropical fruit trees and spice plots right before the climb.' },
      { name: 'Kattery Waterfalls & Park', distance: '65 KM from CBE', description: 'Easy roadside bridge stop with cascading hill runoff and tea slopes behind it.' },
      { name: 'Lamb’s Rock & Dolphin’s Nose', distance: '78 KM from CBE', description: 'Open cliff edges looking out over the Coimbatore plains and Catherine Falls.' },
      { name: 'Valley Viewpoint Coonoor', distance: '72 KM from CBE', description: 'Wide curve viewpoint framing the toy-train line cutting across bright green tea estates.' },
    ],
    niceHotels: [
      { name: 'Savoy - IHCL SeleQtions', tier: 'Luxury Resort', area: 'Ooty Town', highlight: 'Timeless hill cottages with fireplace lounges and trimmed rose lawns.' },
      { name: 'Sterling Ooty Fern Hill', tier: 'Luxury Resort', area: 'Fern Hill', highlight: 'Wide valley decks, family play areas, and farm-fresh dining.' },
      { name: 'Gateway Coonoor (Taj)', tier: 'Heritage Stay', area: 'Upper Coonoor', highlight: 'Calm garden retreat tucked away from Ooty town crowds.' },
      { name: 'Hotel Gem Park', tier: 'Comfort & Budget', area: 'Sheddon Road, Ooty', highlight: 'Handy central spot featuring a heated pool and roomy family suites.' },
    ],
    restRoomsAndStops: [
      { name: 'A2B (Adyar Ananda Bhavan)', location: 'Mettupalayam Highway (Near Karamadai)', features: 'Clean family washrooms, wide parking, quick veg tiffin & coffee' },
      { name: 'Sri Annapoorna', location: 'Mettupalayam Main Road', features: 'Well-kept restrooms, signature sambar vada, speedy counter service' },
      { name: 'Coonoor Hill Station Rest Point', location: 'Near Coonoor Bus Stand', features: 'Tourist convenience centre, hot tea stalls, and ATM access' },
    ],
    favoriteFoods: [
      { dish: 'Ooty Varkey', famousAt: 'West Coast Bakery / Modern Stores', description: 'Crisp, layered flaky biscuit made for dipping into steaming hill tea.' },
      { dish: 'Handmade Nilgiri Chocolates', famousAt: 'King Star & Moddy’s Confectionery', description: 'Nutty dark squares, coffee centres, and fruit truffles packed fresh.' },
      { dish: 'Badaga Sandhavai & Eragi Pittu', famousAt: 'Native Nilgiri Eateries', description: 'Warm rice noodles and steamed millet dishes seasoned simply with local spices.' },
      { dish: 'Fresh Nilgiri Tea', famousAt: 'Doddabetta Tea Factory Outlet', description: 'Brisk high-altitude black and green teas poured straight from the estate.' },
    ],
    cultureAndTips: [
      'Leave single-use plastic water bottles behind — the Nilgiris strictly enforces a plastic ban at checkpoints.',
      'Even in summer, carry a light fleece and compact umbrella; mountain fog rolls in quickly after 4 PM.',
      'Our drivers take the 36 bends smoothly with minimal sudden braking to help avoid motion sickness.',
      'If you want the Mettupalayam–Ooty toy train, lock in IRCTC seats around 30 days ahead.',
    ],
  },
  {
    id: 'adiyogi',
    name: 'Isha Yoga Center & Adiyogi',
    title: 'Adiyogi & Isha Ashram Half-Day Cab Plan',
    tagline: 'Peaceful evening drive to the Velliangiri foothills',
    distanceFromCbe: '32 KM',
    driveTime: '1.0 Hour',
    isHillStation: false,
    category: 'spiritual',
    fixedFareSedan: 1100,
    fixedFareSUV: 1600,
    aboutCity:
      'Just an hour west of town at the edge of the Velliangiri hills, the Isha Yoga Center blends quiet meditation spaces with dramatic mountain views. Visitors come for Dhyanalinga, Linga Bhairavi, the consecrated water tanks, and the towering 112-foot black steel Adiyogi bust.',
    highlights: [
      '112-ft Adiyogi Plaza',
      'Quiet Dhyanalinga Dome',
      'Suryakund & Chandrakund',
      'Weekend 3D Light Show',
    ],
    itinerary: [
      { time: '02:30 PM', title: 'City or Airport Pickup', description: 'Head west along Siruvani Road past swaying coconut groves and rising foothills.' },
      { time: '03:45 PM', title: 'Entry & Theerthakund Dip', description: 'Store footwear and phones, then step into the cool subterranean tanks (separate pools for men and women).' },
      { time: '04:45 PM', title: 'Dhyanalinga & Linga Bhairavi', description: 'Spend unhurried silence inside the brick dome before visiting the vibrant Devi shrine.' },
      { time: '06:15 PM', title: 'Golden Hour at Adiyogi', description: 'Stroll out to the wide courtyard as sunset light catches the Velliangiri ridge behind the statue.' },
      { time: '07:00 PM', title: 'Adiyogi Divya Darshanam Show', description: 'Watch the 14-minute projection mapping story glow across Adiyogi on weekends and special days.' },
      { time: '08:00 PM', title: 'Light Millet Dinner', description: 'Grab warm dosas, herbal drinks, and pure-veg dishes at Moondram Pirai or Peepal Cafe.' },
      { time: '09:00 PM', title: 'Easy Ride Back to Town', description: 'Walk straight to your waiting cab for a calm drop at your hotel, station, or CJB.' },
    ],
    onTheWaySightseeing: [
      { name: 'Perur Pateeswarar Temple', distance: '8 KM from CBE', description: 'Ancient Chola shrine famed for the finely carved stone pillars of its Kanaka Sabha hall.' },
      { name: 'Velliangiri Hills Foothills (Poondi)', distance: '28 KM from CBE', description: 'Breezy hill-base temple village where forest streams meet the plains.' },
      { name: 'Madukkarai Forest Corridor Views', distance: '20 KM from CBE', description: 'Open green stretches lined with palms, farm lanes, and occasional peacocks.' },
    ],
    niceHotels: [
      { name: 'Nadhi Isha Cottages & Chitra', tier: 'Heritage Stay', area: 'Inside / Near Ashram', highlight: 'Simple, serene rooms close to morning programs and silent spaces.' },
      { name: 'Radisson Blu Coimbatore', tier: 'Luxury Resort', area: 'Peelamedu, CBE', highlight: 'Upscale city stay near CJB Airport with easy highway departure.' },
      { name: 'Le Meridien Coimbatore', tier: 'Luxury Resort', area: 'Avinashi Road', highlight: 'Spacious rooms, spa, and quick bypass link heading west.' },
      { name: 'Poondi Temple Guesthouses', tier: 'Comfort & Budget', area: 'Poondi Foothills', highlight: 'No-frills pilgrim stays tucked right beside the foothills.' },
    ],
    restRoomsAndStops: [
      { name: 'Isha Welcome Point Restrooms', location: 'Adiyogi Entry Plaza', features: 'Large clean washrooms, footwear counters, and safe phone lockers' },
      { name: 'Sri Krishna Sweets Highway Counter', location: 'Perur Bypass', features: 'Tidy restrooms, filter coffee, and fresh boxes of Mysorepak' },
      { name: 'Siruvani Road Highway Food Plaza', location: 'Thondamuthur Junction', features: 'Easy parking, clean toilets, tender coconut & evening tea' },
    ],
    favoriteFoods: [
      { dish: 'Ragi Kali & Vendakkai Mandi', famousAt: 'Rural Thondamuthur Mess', description: 'Wholesome finger-millet meal paired with tangy countryside okra gravy.' },
      { dish: 'Millet Dosa & Sukku Coffee', famousAt: 'Peepal Cafe (Isha Campus)', description: 'Light crisp foxtail-millet dosa alongside spiced dry-ginger coffee.' },
      { dish: 'Siruvani Ghee Roast', famousAt: 'Hotel Anandhas / Annapoorna', description: 'Golden lacy roast made with Coimbatore’s sweet Siruvani water.' },
    ],
    cultureAndTips: [
      'Dress modestly for Dhyanalinga — shoulders and knees should be covered.',
      'Phones go into quiet lockers before entering the inner meditation dome.',
      'Weekend light shows usually start around 7:00 PM; reach the plaza by 6:00 PM for good sightlines.',
      'Late-night return cabs are scarce near Poondi — keeping your cab parked on wait makes exiting effortless.',
    ],
  },
  {
    id: 'valparai',
    name: 'Valparai & Sholayar',
    title: 'Valparai 40-Bend Forest & Tea Estate Drive',
    tagline: 'Rainforest switchbacks, dams & wild mountain views',
    distanceFromCbe: '105 KM',
    driveTime: '3.5 Hours',
    isHillStation: true,
    category: 'wildlife',
    fixedFareSedan: 3800,
    fixedFareSUV: 5200,
    aboutCity:
      'Sitting quietly at 3,500 feet inside the Anamalai range, Valparai skips heavy tourist noise in favour of endless tea blankets, deep blue dams, and thriving rainforest corridors. The winding climb up 40 switchbacks from Pollachi is half the thrill.',
    highlights: [
      '40 Numbered Hairpin Turns',
      'Sholayar Reservoir Views',
      'Aliyar Dam Morning Halt',
      'Lion-Tailed Macaque Belt',
    ],
    itinerary: [
      { time: '06:00 AM', title: 'Early Start Past Pollachi', description: 'Roll out of Coimbatore through palm-lined countryside toward the reserve checkpost.' },
      { time: '07:30 AM', title: 'Aliyar Dam & Morning Tiffin', description: 'Grab quick photos by the calm reservoir and eat breakfast near the gate.' },
      { time: '08:30 AM', title: 'Climb All 40 Hairpin Bends', description: 'Pause along bends 9, 27, and 34 as mist lifts off the dense green canopy below.' },
      { time: '11:00 AM', title: 'Carver Marsh & Loam’s View', description: 'Take in sweeping valley views honouring the planter who pioneered Valparai’s tea estates.' },
      { time: '01:00 PM', title: 'Hearty Estate-Town Lunch', description: 'Enjoy spicy country-style meals with red rice in a warm local mess.' },
      { time: '02:30 PM', title: 'Sholayar Dam Stop', description: 'See the massive high-altitude reservoir framed by deep rainforest ridges.' },
      { time: '04:30 PM', title: 'Nirar Dam & Mist Walk', description: 'Pause beside quiet flowing cascades and cool forest air before heading back.' },
      { time: '05:30 PM', title: 'Sunset Descent Toward Aliyar', description: 'Roll downhill smoothly with warm golden light fading across the reservoir.' },
    ],
    onTheWaySightseeing: [
      { name: 'Aliyar Dam & Aquarium', distance: '65 KM from CBE', description: 'Popular lakeside park tucked right below the climbing ghat wall.' },
      { name: 'Loam’s Viewpoint (9th Hairpin Bend)', distance: '78 KM from CBE', description: 'Crisp balcony view back down toward Aliyar’s bright blue basin.' },
      { name: 'Monkey Falls', distance: '70 KM from CBE', description: 'Natural hill stream cascade right beside the forest road.' },
      { name: 'Koozhangal River View', distance: '108 KM from CBE', description: 'Smooth pebble river winding gently between shady tea slopes.' },
    ],
    niceHotels: [
      { name: 'Briar Tea Bungalows', tier: 'Heritage Stay', area: 'Sirukundra Estate', highlight: 'Classic planter-era bungalows wrapped in quiet tea rows.' },
      { name: 'Stanmore Garden Bungalow', tier: 'Luxury Resort', area: 'Stanmore Estate', highlight: 'Wide garden lawns, cool verandah tea, and attentive estate staff.' },
      { name: 'Hotel Green Hill', tier: 'Comfort & Budget', area: 'Valparai Town', highlight: 'Clean, straightforward stay right inside town with easy parking.' },
      { name: 'Coco Lagoon by Great Mount', tier: 'Luxury Resort', area: 'Pollachi Foothills', highlight: 'Upscale base surrounded by palms if you prefer staying below the climb.' },
    ],
    restRoomsAndStops: [
      { name: 'TTDC Aliyar Restaurant', location: 'Aliyar Dam Gate', features: 'Clean washrooms, simple breakfast, easy parking before the bends' },
      { name: 'Valparai Town Central Complex', location: 'Main Bus Terminal', features: 'Basic public toilets, tea shops, and local snacks' },
      { name: 'Hotel Green Hill Rest Stop', location: 'Valparai Town', features: 'Tidy dining stop ideal for families travelling with kids' },
    ],
    favoriteFoods: [
      { dish: 'Country Chicken (Nattu Kozhi) Roast', famousAt: 'Kongu Mess Valparai', description: 'Pepper-rich local roast served steaming hot beside rice or parotta.' },
      { dish: 'Estate Cardamom & Vanilla Tea', famousAt: 'Woodbriar Estate Outlets', description: 'Fragrant fresh-picked leaf blends straight off surrounding slopes.' },
      { dish: 'Pollachi Elaneer Payasam', famousAt: 'Local Pollachi Highway Stalls', description: 'Chilled tender-coconut dessert that hits the spot on the drive back.' },
    ],
    cultureAndTips: [
      'Uphill private entry through Aliyar forest gate closes strictly around 6:00 PM — plan early.',
      'Never step out beside wild elephants or bison; stay calm inside the cab and wait quietly.',
      'Keep horns off through wildlife zones and avoid feeding macaques along the road.',
      'Light drizzle can arrive in any month, so pack a jacket and firm walking shoes.',
    ],
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    title: 'Kodaikanal Lake & Cliffside Day-Trip Guide',
    tagline: 'Misty pines, star-shaped lake & cool Palani hills',
    distanceFromCbe: '175 KM',
    driveTime: '4.5 Hours',
    isHillStation: true,
    category: 'hillstation',
    fixedFareSedan: 5900,
    fixedFareSUV: 7800,
    aboutCity:
      'High up at 2,133 metres in the Palani Hills, Kodaikanal slows everything down with pine canopies, drifting cloud banks, quiet walking paths, and a classic star-shaped lake at its heart. It makes an unforgettable long day or relaxed weekend out of Coimbatore.',
    highlights: [
      'Boating on Star-Shaped Lake',
      'Coaker’s Walk Morning Clouds',
      'Pillar Rocks & Pine Forest',
      'Silver Cascade Roadside Halt',
    ],
    itinerary: [
      { time: '05:30 AM', title: 'Early Highway Roll-Out', description: 'Leave Coimbatore before sunrise so you reach the ghats with fresh daylight.' },
      { time: '08:00 AM', title: 'Breakfast Near Palani / Batlagundu', description: 'Recharge over hot pongal, crisp dosa, and filter coffee on the highway.' },
      { time: '10:00 AM', title: 'Silver Cascade Falls', description: 'Quick roadside pause to feel the spray from the overflowing lake stream.' },
      { time: '11:00 AM', title: 'Coaker’s Walk & Bryant Park', description: 'Follow the cliff walkway for drifting cloud views, then wander the floral beds.' },
      { time: '01:00 PM', title: 'Lunch Close to Kodai Lake', description: 'Try cozy hill cafes or warm comforting South Indian meals overlooking the water.' },
      { time: '02:30 PM', title: 'Pillar Rocks & Guna Caves', description: 'Take in dramatic vertical cliffs framed by swirling mountain mist.' },
      { time: '04:00 PM', title: 'Pine Forest & Moir Point', description: 'Easy walk beneath tall sloping pines before late-afternoon fog thickens.' },
      { time: '05:30 PM', title: 'Pedal Boating & Evening Stroll', description: 'Close the day slowly on the lake before checking in or cruising down.' },
    ],
    onTheWaySightseeing: [
      { name: 'Silver Cascade Falls', distance: '165 KM from CBE', description: 'Bright white waterfall tumbling right next to the main climb into Kodai.' },
      { name: 'Dum Dum Rock Viewpoint', distance: '150 KM from CBE', description: 'High roadside pull-over looking wide across forested valleys below.' },
      { name: 'Palani Temple Foothills', distance: '105 KM from CBE', description: 'Iconic hilltop shrine rising clearly along the highway halfway there.' },
    ],
    niceHotels: [
      { name: 'The Carlton Kodaikanal', tier: 'Luxury Resort', area: 'Lake Road', highlight: 'Front-row lake views with classic wooden warmth and lawn walks.' },
      { name: 'Tamara Kodai', tier: 'Luxury Resort', area: 'St. Mary’s Road', highlight: 'Restored heritage property pairing crisp modern comfort with hill calm.' },
      { name: 'Villa Retreat', tier: 'Heritage Stay', area: 'Coaker’s Walk', highlight: 'Intimate stone cottages tucked right beside the ridge walkway.' },
      { name: 'Sterling Kodaikanal Lake', tier: 'Comfort & Budget', area: 'Gymkhana Road', highlight: 'Family-friendly rooms a short drive from the boat jetty.' },
    ],
    restRoomsAndStops: [
      { name: 'Highway Grand Palace', location: 'Dharapuram / Palani Highway', features: 'Spotless toilets, breakfast buffet, shaded family parking' },
      { name: 'Ghat Foothill Toll Plaza Rest Area', location: 'Base of Kodai Ghats', features: 'Quick washroom stop before the continuous uphill climb' },
      { name: 'Carlton Plaza Tourist Restrooms', location: 'Near Lake Gate', features: 'Handy central rest area while exploring around the lake' },
    ],
    favoriteFoods: [
      { dish: 'Hot Spiced Corn & Thukpa', famousAt: 'Tibetan Market Kodaikanal', description: 'Steaming noodle bowls and buttered corn made for chilly evenings.' },
      { dish: 'Homemade Fruit & Nut Fudge', famousAt: 'Eco Nut & Pastry Corner', description: 'Soft dark fudge and jam jars perfect for packing back home.' },
      { dish: 'Wood-Fired Sourdough Pizza', famousAt: 'Cloud Street Cafe', description: 'Crisp crust pies served warm in a laid-back hillside room.' },
    ],
    cultureAndTips: [
      'Evenings dip chilly quickly — pack woollens or jackets even during March–May.',
      'Mornings before 11 AM usually offer the clearest valley views before clouds move in.',
      'Avoid plastic bottles and bags; local checkpoints inspect hill-bound vehicles.',
      'A 5:30 AM departure gives you maximum unhurried daylight at every viewpoint.',
    ],
  },
  {
    id: 'pollachi',
    name: 'Pollachi & Topslip',
    title: 'Pollachi Coconut Lanes & Topslip Safari Trip',
    tagline: 'Breezy farm roads, tender coconuts & forest reserve',
    distanceFromCbe: '45 KM',
    driveTime: '1.0 Hour',
    isHillStation: false,
    category: 'wildlife',
    fixedFareSedan: 1700,
    fixedFareSUV: 2400,
    aboutCity:
      'Barely an hour south of Coimbatore, Pollachi slows the pace with shimmering coconut canopies, quiet village canals, and direct access into the lush Anamalai Tiger Reserve at Topslip. It is an effortless green escape for families and weekend photographers.',
    highlights: [
      'Windmill & Coconut Drives',
      'Topslip Forest Van Safari',
      'Aliyar Reservoir Sunset',
      'Historic Anaimalai Shrines',
    ],
    itinerary: [
      { time: '06:30 AM', title: 'Leave Coimbatore After Dawn', description: 'Enjoy cool breeze and open lanes down the Pollachi highway.' },
      { time: '07:30 AM', title: 'Quick Breakfast in Pollachi', description: 'Stop for hot dosas and coffee before heading toward Sethumadai.' },
      { time: '08:30 AM', title: 'Enter Topslip Forest Route', description: 'Roll through dense teak and bamboo lanes toward the reserve reception.' },
      { time: '09:30 AM', title: 'Guided Reserve Van Safari', description: 'Ride forest trails watching for spotted deer, bison, and wild birds.' },
      { time: '01:00 PM', title: 'Traditional Banana-Leaf Lunch', description: 'Taste home-style regional curries and fresh buttermilk.' },
      { time: '02:30 PM', title: 'Aliyar Dam & Farm Stroll', description: 'Pause beside open hills and shady coconut estates.' },
      { time: '04:30 PM', title: 'Masani Amman Temple Visit', description: 'Call at the revered Anaimalai shrine before dusk falls.' },
      { time: '06:30 PM', title: 'Smooth Drop Back in Coimbatore', description: 'Return home in time for a relaxed dinner.' },
    ],
    onTheWaySightseeing: [
      { name: 'Kinathukadavu Windmill Farm', distance: '25 KM from CBE', description: 'Wide open ridge framed by spinning white turbines against blue sky.' },
      { name: 'Sethumadai Village Trail', distance: '60 KM from CBE', description: 'Picture-postcard country lane bordered by dense coconut groves.' },
      { name: 'Kozhikamuthi Elephant Camp', distance: '72 KM from CBE', description: 'Forest camp inside the reserve reachable via scheduled park safari.' },
    ],
    niceHotels: [
      { name: 'Coco Lagoon by Great Mount', tier: 'Luxury Resort', area: 'Meenkarai Road', highlight: 'Poolside farm resort set right inside tranquil palm acreage.' },
      { name: 'Banyan Tree Farm Stay', tier: 'Heritage Stay', area: 'Sethumadai', highlight: 'Slow rural living with home-cooked meals near the forest edge.' },
      { name: 'Hotel Nivetha’s Grand', tier: 'Comfort & Budget', area: 'Pollachi Town', highlight: 'Modern clean rooms with easy access to main junctions.' },
    ],
    restRoomsAndStops: [
      { name: 'A2B Kinathukadavu Toll Plaza', location: 'NH 83 Highway', features: 'Spotless washrooms, safe parking, quick breakfast & coffee' },
      { name: 'Topslip Reception Center', location: 'Sethumadai Gate', features: 'Visitor lounge, restrooms, and forest safari ticket counter' },
    ],
    favoriteFoods: [
      { dish: 'Fresh Tender Coconut', famousAt: 'Highway Roadside Stalls', description: 'Sweet, chilled local harvests poured right on the farm edge.' },
      { dish: 'Kattu Soru Variety Rice', famousAt: 'Native Pollachi Farm Stays', description: 'Aromatic mixed rice parcels wrapped warm in green banana leaves.' },
      { dish: 'Pallipalayam Mutton / Mushroom', famousAt: 'Classic Pollachi Mess', description: 'Dry-roasted shallots, red chillies, and sliced coconut cooked crisp.' },
    ],
    cultureAndTips: [
      'Pre-check Topslip safari slot timings on weekends — morning rides fill fast.',
      'Dress in muted greens or earth tones and keep voices low inside forest lanes.',
      'Early mornings between October and March bring the best light for farm drives.',
      'Avoid carrying loud Bluetooth speakers or littering inside wildlife zones.',
    ],
  },
  {
    id: 'munnar',
    name: 'Munnar (Kerala)',
    title: 'Munnar Tea Valleys & Marayoor Drive from Coimbatore',
    tagline: 'Emerald ridges, sandalwood woods & cool Kerala mist',
    distanceFromCbe: '160 KM',
    driveTime: '4.5 Hours',
    isHillStation: true,
    category: 'hillstation',
    fixedFareSedan: 5400,
    fixedFareSUV: 7200,
    aboutCity:
      'Where three misty streams meet among rolling carpets of green, Munnar delivers South India’s widest tea-estate horizons. Driving over via Udumalpet and Chinnar turns the interstate highway itself into a scenic highlight.',
    highlights: [
      'Chinnar Forest Crossing',
      'Marayoor Sandalwood Route',
      'Eravikulam Tahr Hills',
      'Mattupetty Dam Boat Views',
    ],
    itinerary: [
      { time: '05:30 AM', title: 'Early Start Toward Udumalpet', description: 'Cross into Kerala hills before midday warmth builds.' },
      { time: '07:30 AM', title: 'Chinnar Wildlife Corridor', description: 'Cruise quietly through dry scrub forest watching for deer and giant squirrels.' },
      { time: '09:00 AM', title: 'Marayoor Forest & Jaggery Halt', description: 'Sample warm hand-rolled sugarcane jaggery beside fragrant sandalwood groves.' },
      { time: '11:00 AM', title: 'Eravikulam National Park', description: 'Step into sweeping shola grasslands famed for rare Nilgiri Tahr.' },
      { time: '01:30 PM', title: 'Kerala Sadhya or Malabar Lunch', description: 'Pause in Munnar town for classic banana-leaf meals or coastal curries.' },
      { time: '03:00 PM', title: 'Mattupetty Dam & Echo Point', description: 'Follow calm lakeside curves framed by pine banks and distant peaks.' },
      { time: '05:00 PM', title: 'Tea Tasting & Spice Browsing', description: 'Pick up fresh cardamom, black pepper, and high-grown Munnar tea.' },
    ],
    onTheWaySightseeing: [
      { name: 'Chinnar Wildlife Sanctuary', distance: '90 KM from CBE', description: 'Quiet interstate forest stretch with scenic riverbanks.' },
      { name: 'Lakkam Waterfalls', distance: '135 KM from CBE', description: 'Cool mountain cascade tucked inside dense forest shade.' },
      { name: 'Marayoor Dolmens (Muniyaras)', distance: '110 KM from CBE', description: 'Prehistoric stone burial chambers perched on open hill boulders.' },
    ],
    niceHotels: [
      { name: 'Fragrant Nature Munnar', tier: 'Luxury Resort', area: 'Pothamedu', highlight: 'Balcony fireplaces looking straight across endless rolling tea hills.' },
      { name: 'Windermere Estate', tier: 'Heritage Stay', area: 'Pallivasal', highlight: 'Peaceful cardamom-plantation hideaway known for warm hospitality.' },
      { name: 'Tea County Munnar (KTDC)', tier: 'Comfort & Budget', area: 'Munnar Town', highlight: 'Reliable family rooms nestled close to town viewpoints.' },
    ],
    restRoomsAndStops: [
      { name: 'Udumalpet Bypass Food Mall', location: 'NH 83', features: 'Clean washrooms, fuel stop, hot tiffin & snacks before entering Kerala' },
      { name: 'Marayoor Kerala Tourism Rest Point', location: 'Near Forest Station', features: 'Tidy break point along the forest climb with tea stalls' },
    ],
    favoriteFoods: [
      { dish: 'Appam & Warm Stew', famousAt: 'Saravana Bhavan Munnar', description: 'Lacy soft rice hoppers paired with creamy coconut-milk stew.' },
      { dish: 'Malabar Parotta & Roast', famousAt: 'Rapsy Restaurant', description: 'Flaky layered flatbread beside spiced pepper roast.' },
      { dish: 'Pure Marayoor Sharkara', famousAt: 'Marayoor Village Outlets', description: 'GI-tagged artisanal jaggery crafted in small roadside sheds.' },
    ],
    cultureAndTips: [
      'Carry valid photo ID and confirm Eravikulam entry timing — the park closes during annual breeding weeks.',
      'Kerala border entry permits are clarified clearly before dispatch with zero surprises.',
      'Fog rolls across the tea slopes after sunset, so aim to finish hillside drives early.',
      'Pack light sweaters and motion-relief tablets for young kids.',
    ],
  },
  {
    id: 'palani',
    name: 'Palani Murugan Temple',
    title: 'Palani Hill Temple Pilgrimage Cab Guide',
    tagline: 'Easy temple-day transfer from Coimbatore',
    distanceFromCbe: '105 KM',
    driveTime: '2.5 Hours',
    isHillStation: false,
    category: 'spiritual',
    fixedFareSedan: 3500,
    fixedFareSUV: 4800,
    aboutCity:
      'One of Lord Murugan’s six sacred Arupadaiveedu abodes, Palani’s hilltop Dhandayuthapani Swamy shrine draws families year-round. A direct cab turns the pilgrimage into a calm, unhurried day with easy rope-car and winch access at the foothills.',
    highlights: [
      'Rope Car & Winch Ascent',
      'Hilltop Murugan Darshan',
      'Bogar Siddhar Shrine',
      'Official Panchamirtham Counter',
    ],
    itinerary: [
      { time: '05:30 AM', title: 'Early Pickup from Home or Hotel', description: 'Smooth morning run down State Highway past Pollachi or Dharapuram.' },
      { time: '08:00 AM', title: 'Reach Adivaram & Eat Breakfast', description: 'Stop for light vegetarian tiffin before joining the hill queue.' },
      { time: '09:00 AM', title: 'Winch Train or Rope Car Up', description: 'Ride comfortably up the steep rock face with views across Palani town.' },
      { time: '10:00 AM', title: 'Dhandayuthapani Swamy Darshan', description: 'Offer prayers inside the iconic hilltop sanctum at a comfortable pace.' },
      { time: '11:30 AM', title: 'Bogar Samadhi & Outer Prakaram', description: 'Walk quietly around the ancient sage shrine and temple corridors.' },
      { time: '01:00 PM', title: 'Temple Prasadam & Veg Lunch', description: 'Sit down for a wholesome South Indian meal back at Adivaram.' },
      { time: '02:30 PM', title: 'Pick Up GI Panchamirtham', description: 'Buy sealed tins directly from official Devasthanam counters.' },
      { time: '04:00 PM', title: 'Return Ride to Coimbatore', description: 'Relaxed afternoon drop straight to your doorstep.' },
    ],
    onTheWaySightseeing: [
      { name: 'Kudhiraiyar Dam', distance: '90 KM from CBE', description: 'Quiet foothills reservoir backed by green Palani slopes.' },
      { name: 'Periyanayaki Amman Temple', distance: '102 KM from CBE', description: 'Revered town shrine visited by many devotees alongside the hill temple.' },
    ],
    niceHotels: [
      { name: 'Hotel Ganpat Grand', tier: 'Comfort & Budget', area: 'Adivaram, Palani', highlight: 'Clean AC family rooms within easy reach of the winch entrance.' },
      { name: 'Vels Court', tier: 'Comfort & Budget', area: 'Near Bus Stand', highlight: 'Straightforward pilgrim lodging with ample parking.' },
    ],
    restRoomsAndStops: [
      { name: 'Dharapuram Highway Food Court', location: 'State Highway', features: 'Clean washrooms, pure-veg dining, and morning filter coffee' },
      { name: 'Palani Devasthanam Pilgrim Complex', location: 'Adivaram', features: 'Cloakrooms, lockers, and public restrooms close to the hill steps' },
    ],
    favoriteFoods: [
      { dish: 'GI-Tagged Palani Panchamirtham', famousAt: 'Devasthanam Official Counters', description: 'Traditional temple blend of hill banana, jaggery, ghee, and dates.' },
      { dish: 'Kalkandu Pongal & Vada', famousAt: 'Hotel Nalapakam Palani', description: 'Sweet rock-sugar rice paired with crisp golden vadas.' },
    ],
    cultureAndTips: [
      'Traditional attire (veshti, saree, or salwar) makes temple entry smooth for special darshan lines.',
      'Booking winch or rope-car slots online ahead of festival days cuts down waiting.',
      'On Thaipusam and Panguni Uthiram, plan a 4:30 AM departure to beat heavy pilgrim crowds.',
      'Buy Panchamirtham only from official Devasthanam stalls for assured freshness.',
    ],
  },
  {
    id: 'siruvani',
    name: 'Siruvani & Marudhamalai',
    title: 'Siruvani Waterfalls & Marudhamalai Easy Day Out',
    tagline: 'Sweet forest water & Coimbatore’s hilltop temple',
    distanceFromCbe: '36 KM',
    driveTime: '1.0 Hour',
    isHillStation: false,
    category: 'spiritual',
    fixedFareSedan: 1200,
    fixedFareSUV: 1800,
    aboutCity:
      'Blending forest greenery with local devotion, this short loop stays close to Coimbatore while feeling wonderfully refreshing. Start at the breezy Marudhamalai hill shrine, then slip deeper into the green foothills beside Siruvani’s famous sweet-water falls.',
    highlights: [
      'Marudhamalai Hill Temple',
      'Siruvani Forest Drive',
      'Crystal-Clear Waterfall Walk',
      'Easy Half-Day Loop',
    ],
    itinerary: [
      { time: '08:00 AM', title: 'Morning City Pickup', description: 'Quick drive west toward the green Marudhamalai slope.' },
      { time: '09:00 AM', title: 'Marudhamalai Murugan Darshan', description: 'Climb the hill road to offer prayers with sweeping city views.' },
      { time: '11:00 AM', title: 'Cruise to Siruvani Gate', description: 'Head past Thondamuthur plantations toward the Western Ghats checkpost.' },
      { time: '12:00 PM', title: 'Siruvani Falls Walk & Splash', description: 'Follow the forest path to cool mineral-rich mountain water.' },
      { time: '02:00 PM', title: 'Simple Country Lunch', description: 'Pause along Thondamuthur road for warm rice meals.' },
      { time: '04:00 PM', title: 'Drop Back in Coimbatore', description: 'Home with plenty of evening left to spare.' },
    ],
    onTheWaySightseeing: [
      { name: 'Pambar Falls & Trek Base', distance: '30 KM from CBE', description: 'Quiet forest stream pocket bordered by thick green trees.' },
      { name: 'Marudhamalai Botanical Garden', distance: '12 KM from CBE', description: 'Medicinal herbs and shaded walking paths below the hill steps.' },
    ],
    niceHotels: [
      { name: 'Fairfield by Marriott', tier: 'Comfort & Budget', area: 'Coimbatore Airport', highlight: 'Crisp business-friendly rooms close to CJB.' },
      { name: 'The Residency Towers', tier: 'Luxury Resort', area: 'Avinashi Road', highlight: 'Polished city stay with pool and easy cross-town connectivity.' },
    ],
    restRoomsAndStops: [
      { name: 'Thondamuthur Forest Information Center', location: 'Siruvani Road', features: 'Restrooms, basic parking, and entry ticket desk before the forest lane' },
    ],
    favoriteFoods: [
      { dish: 'Fresh Siruvani Drinking Water', famousAt: 'Throughout Coimbatore', description: 'Naturally soft, sweet-tasting mountain water loved across the city.' },
      { dish: 'Rava Kichadi & Ghee Podi Dosa', famousAt: 'Sree Annapoorna Sowbaghya', description: 'Coimbatore breakfast classics poured with thick sambar and chutney.' },
    ],
    cultureAndTips: [
      'Siruvani forest checkpost closes after heavy rain — check access on the morning of travel.',
      'Bring a change of clothes and a towel if you plan to step under the waterfall.',
      'Keep snacks packed carefully away from roadside monkeys near the temple stairs.',
      'Plastic items are checked at the forest entrance, so carry reusable steel bottles.',
    ],
  },
  {
    id: 'mysore',
    name: 'Mysore Palace & Bandipur',
    title: 'Coimbatore to Mysore & Bandipur Heritage Drive',
    tagline: 'Royal halls, sandalwood lanes & forest crossing',
    distanceFromCbe: '200 KM',
    driveTime: '5.0 Hours',
    isHillStation: false,
    category: 'heritage',
    fixedFareSedan: 6300,
    fixedFareSUV: 8500,
    aboutCity:
      'Crossing through the lush Bandipur corridor into Karnataka, Mysuru greets you with grand palace arches, wide tree-lined boulevards, jasmine markets, and Chamundi Hill overlooking the whole city. Ideal as an overnight getaway or scenic one-way transfer.',
    highlights: [
      'Bandipur Forest Drive',
      'Illuminated Mysore Palace',
      'Chamundi Hilltop Views',
      'Brindavan Fountain Evening',
    ],
    itinerary: [
      { time: '05:00 AM', title: 'Early Start via Sathyamangalam', description: 'Leave Coimbatore before rush hour to catch the forest corridor fresh.' },
      { time: '07:30 AM', title: 'Breakfast Stop in Chamarajanagar', description: 'Enjoy warm idli-vada and Karnataka filter coffee along the highway.' },
      { time: '09:00 AM', title: 'Bandipur Forest Crossing', description: 'Watch calmly for deer, langurs, and elephants along regulated forest stretches.' },
      { time: '11:00 AM', title: 'Chamundi Hills Temple', description: 'Take in wide rooftop views of Mysuru after visiting the hilltop goddess.' },
      { time: '01:00 PM', title: 'Classic Mysore Lunch', description: 'Try soft ragi mudde, bisi bele bath, or crisp local dosas.' },
      { time: '02:30 PM', title: 'Explore Amba Vilas Palace', description: 'Wander painted durbar halls, stained-glass domes, and royal courtyards.' },
      { time: '05:30 PM', title: 'Brindavan Gardens Dusk', description: 'Finish amid lit fountains and calm evening breezes.' },
    ],
    onTheWaySightseeing: [
      { name: 'Bannari Amman Temple', distance: '70 KM from CBE', description: 'Popular stop right below the curving Dhimbam forest ascent.' },
      { name: 'Nanjangud Srikanteshwara Temple', distance: '175 KM from CBE', description: 'Grand riverbank Shiva shrine south of Mysuru.' },
    ],
    niceHotels: [
      { name: 'Grand Mercure Mysore', tier: 'Luxury Resort', area: 'Sayyaji Rao Road', highlight: 'Modern comfort a short walk from palace lights and festive streets.' },
      { name: 'Lalitha Mahal Palace Hotel', tier: 'Heritage Stay', area: 'Chamundi Foothills', highlight: 'Iconic white palace stay framed by sprawling lawns.' },
    ],
    restRoomsAndStops: [
      { name: 'Chamarajanagar Highway Food Plaza', location: 'NH 209', features: 'Clean family washrooms, shaded parking, and breakfast counters' },
    ],
    favoriteFoods: [
      { dish: 'Original Mysore Pak', famousAt: 'Guru Sweet Mart (Since 1935)', description: 'Melt-in-the-mouth ghee fudge made fresh in small daily batches.' },
      { dish: 'Mylari Dosa', famousAt: 'Original Vinayaka Mylari (Nazarbad)', description: 'Pillowy white butter dosa served with cool coconut chutney.' },
    ],
    cultureAndTips: [
      'Dhimbam & Bandipur night traffic rules apply — daylight departures make the ride smooth and scenic.',
      'Sunday and festival evenings light up Mysore Palace in thousands of warm bulbs.',
      'Keep original ID cards handy for palace entry and state checkpoint checks.',
      'Interstate Karnataka permits and highway tolls are always confirmed upfront before departure.',
    ],
  },
  {
    id: 'yercaud',
    name: 'Yercaud & Salem',
    title: 'Yercaud Coffee Hills & 20-Bend Quiet Escape',
    tagline: 'Laid-back coffee slopes in the Shevaroy hills',
    distanceFromCbe: '165 KM',
    driveTime: '3.5 Hours',
    isHillStation: true,
    category: 'hillstation',
    fixedFareSedan: 5300,
    fixedFareSUV: 7000,
    aboutCity:
      'Tucked quietly at 1,515 metres above Salem, Yercaud offers coffee-scented air, orange orchards, glassy lake walks, and gentle viewpoints — without the heavy queues of busier hill stations. Great for families seeking an easy slow weekend.',
    highlights: [
      '20 Smooth Hairpin Turns',
      'Pagoda Point & Lady’s Seat',
      'Calm Emerald Lake Boating',
      'Estate Coffee Stops',
    ],
    itinerary: [
      { time: '06:00 AM', title: 'Roll Out on NH 544', description: 'Easy straight highway cruising toward Salem in soft morning light.' },
      { time: '08:30 AM', title: 'Breakfast Stop in Salem', description: 'Try crisp dosas or local street favourites before turning uphill.' },
      { time: '09:30 AM', title: 'Ascend the 20 Hairpin Bends', description: 'Smooth forested climb rising steadily above Salem city below.' },
      { time: '11:00 AM', title: 'Pagoda Point & Lady’s Seat', description: 'Catch wide views across winding valleys and coffee ridges.' },
      { time: '01:00 PM', title: 'Lunch Beside the Coffee Slopes', description: 'Slow meal at a breezy hillside garden cafe.' },
      { time: '02:30 PM', title: 'Yercaud Lake & Anna Park', description: 'Relaxed pedal boating followed by a shaded garden loop.' },
      { time: '05:00 PM', title: 'Shevaroy Mountain Temple', description: 'Visit the cool ridge-top shrine for calm sunset air.' },
    ],
    onTheWaySightseeing: [
      { name: 'Bhavani Sangameshwarar Temple', distance: '95 KM from CBE', description: 'Revered river-confluence shrine just off the highway.' },
      { name: 'Salem Mettur Dam View', distance: '140 KM from CBE', description: 'Expansive reservoir corridor offering an easy scenic detour.' },
    ],
    niceHotels: [
      { name: 'Great Trails Yercaud by GRT Hotels', tier: 'Luxury Resort', area: 'Lady’s Seat Road', highlight: 'Wide cliffside decks, pool, and family activities overlooking the plains.' },
      { name: 'Grand Palace Hotel & Spa', tier: 'Comfort & Budget', area: 'Killiyur Falls Road', highlight: 'Warm valley-facing rooms close to the lake.' },
    ],
    restRoomsAndStops: [
      { name: 'Saravana Bhavan Erode Tollway', location: 'NH 544', features: 'Clean washrooms, fuel access, fast veg breakfast, and wide parking' },
    ],
    favoriteFoods: [
      { dish: 'Shade-Grown Arabica Coffee', famousAt: 'MSP Coffee Clinic', description: 'Aromatic small-batch coffee roasted straight from Shevaroy beans.' },
      { dish: 'Salem Thattu Vadai Set', famousAt: 'Salem Street Food Kiosks', description: 'Crisp stacked rice crackers packed with tangy chutney and grated veggies.' },
    ],
    cultureAndTips: [
      'Take the 20 bends early on weekends to beat afternoon mist and town traffic.',
      'Bring home freshly roasted Shevaroy coffee beans and natural hill honey.',
      'Light evening breeze turns cool quickly near Pagoda Point — keep a light shawl handy.',
      'Yercaud stays relaxed year-round, making it ideal with elders and young children.',
    ],
  },
];
