export const airlineContent = {
  indigo: {
    name: 'IndiGo',
    code: '6E',
    theme: {
      primary: '#001B94',
      secondary: '#03137C',
      accent: '#8db3ff',
      surface: 'rgba(3, 19, 124, 0.3)',
      gradient:
        'linear-gradient(135deg, rgba(0,27,148,0.88), rgba(3,19,124,0.58), rgba(15,23,42,0.88))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-clouds-from-an-airplane-window-1560109805460?download=1080p',
    subtitle:
      'High-frequency domestic getaways, elevated comfort, and smooth connections for every journey.',
    destinations: [
      {
        city: 'Chennai',
        airport: 'MAA',
        price: '$149',
        image:
          'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80',
        description: 'Coastal culture, heritage districts, and elevated culinary hotspots.',
      },
      {
        city: 'Delhi',
        airport: 'DEL',
        price: '$171',
        image:
          'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80',
        description: 'Capital energy with monuments, markets, and all-day city discoveries.',
      },
      {
        city: 'Bangalore',
        airport: 'BLR',
        price: '$156',
        image:
          'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80',
        description: 'Green escapes, start-up buzz, and premium lounge-ready travel.',
      },
      {
        city: 'Mumbai',
        airport: 'BOM',
        price: '$188',
        image:
          'https://images.unsplash.com/photo-1526481280695-3c4691d1c2ff?auto=format&fit=crop&w=900&q=80',
        description: 'Seafront glamour, cinema nights, and nonstop urban momentum.',
      },
    ],
    signatureRoutes: [
      { id: 'in-route-1', from: 'Bangalore', to: 'Goa', duration: '1h 20m', fare: '$129' },
      { id: 'in-route-2', from: 'Chennai', to: 'Delhi', duration: '2h 45m', fare: '$149' },
      { id: 'in-route-3', from: 'Mumbai', to: 'Jaipur', duration: '1h 55m', fare: '$138' },
      { id: 'in-route-4', from: 'Hyderabad', to: 'Kolkata', duration: '2h 15m', fare: '$141' },
    ],
    deals: [
      { title: 'Early Bird Saver', copy: 'Save up to 20% on morning departures booked 14 days in advance.' },
      { title: 'Weekend Escape', copy: 'Bundle carry-on and preferred seats for a limited-time city break fare.' },
      { title: 'Flexi Change', copy: 'Complimentary one-time schedule change on select domestic routes.' },
    ],
    testimonials: [
      { name: 'Aanya Mehta', role: 'Frequent flyer', quote: 'Clean booking flow, quick route selection, and a very polished travel-first interface.' },
      { name: 'Rohan Shah', role: 'Startup founder', quote: 'The airline switching makes comparison feel instant and genuinely useful.' },
    ],
    flights: [
      {
        id: 1,
        flightNumber: '6E 421',
        route: 'Chennai → Delhi',
        from: 'Chennai',
        to: 'Delhi',
        duration: '2h 45m',
        price: '$149',
        departure: '06:30',
        arrival: '09:15',
      },
      {
        id: 2,
        flightNumber: '6E 782',
        route: 'Bangalore → Mumbai',
        from: 'Bangalore',
        to: 'Mumbai',
        duration: '1h 50m',
        price: '$156',
        departure: '09:20',
        arrival: '11:10',
      },
      {
        id: 3,
        flightNumber: '6E 114',
        route: 'Delhi → Goa',
        from: 'Delhi',
        to: 'Goa',
        duration: '2h 30m',
        price: '$164',
        departure: '13:10',
        arrival: '15:40',
      },
    ],
  },
  airindia: {
    name: 'Air India',
    code: 'AI',
    theme: {
      primary: '#ed1b23',
      secondary: '#ffffff',
      accent: '#ffd6d6',
      surface: 'rgba(237, 27, 35, 0.22)',
      gradient:
        'linear-gradient(135deg, rgba(237,27,35,0.9), rgba(124,10,15,0.7), rgba(15,23,42,0.92))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-aerial-view-of-city-at-night-1564369804527?download=1080p',
    subtitle:
      'A flagship cabin experience that pairs refined hospitality with long-haul global reach.',
    destinations: [
      {
        city: 'Tokyo',
        airport: 'HND',
        price: '$699',
        image:
          'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=900&q=80',
        description: 'Skyline brilliance, cultural icons, and precision-crafted luxury escapes.',
      },
      {
        city: 'Singapore',
        airport: 'SIN',
        price: '$512',
        image:
          'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80',
        description: 'Marina views, designer stays, and seamless city discovery.',
      },
      {
        city: 'Sydney',
        airport: 'SYD',
        price: '$845',
        image:
          'https://images.unsplash.com/photo-1506973035872-a4ec16b8d23f?auto=format&fit=crop&w=900&q=80',
        description: 'Harbourfront glamour and coastal adventure in one iconic arrival.',
      },
      {
        city: 'San Francisco',
        airport: 'SFO',
        price: '$921',
        image:
          'https://images.unsplash.com/photo-1521464302861-ce943915d1c3?auto=format&fit=crop&w=900&q=80',
        description: 'Golden Gate panoramas and premium transpacific connections.',
      },
    ],
    signatureRoutes: [
      { id: 'ai-route-1', from: 'Delhi', to: 'Tokyo', duration: '7h 05m', fare: '$699' },
      { id: 'ai-route-2', from: 'Mumbai', to: 'Singapore', duration: '5h 35m', fare: '$512' },
      { id: 'ai-route-3', from: 'Bengaluru', to: 'Sydney', duration: '12h 10m', fare: '$845' },
      { id: 'ai-route-4', from: 'Delhi', to: 'San Francisco', duration: '15h 40m', fare: '$921' },
    ],
    deals: [
      { title: 'Global Gateway', copy: 'Extra checked baggage on select intercontinental departures.' },
      { title: 'Business Upgrade Bid', copy: 'Place a smart bid and move into a premium cabin experience.' },
      { title: 'Family Fare Bundle', copy: 'Seat selection and meals included for curated family itineraries.' },
    ],
    testimonials: [
      { name: 'Priya Nair', role: 'Luxury traveler', quote: 'The premium styling instantly feels aligned with a flagship airline booking portal.' },
      { name: 'Kabir Arora', role: 'Consultant', quote: 'Search-to-results routing is clear and makes itinerary exploration effortless.' },
    ],
    flights: [
      {
        id: 1,
        flightNumber: 'AI 306',
        route: 'Mumbai → Singapore',
        from: 'Mumbai',
        to: 'Singapore',
        duration: '5h 35m',
        price: '$512',
        departure: '07:45',
        arrival: '15:20',
      },
      {
        id: 2,
        flightNumber: 'AI 358',
        route: 'Delhi → Tokyo',
        from: 'Delhi',
        to: 'Tokyo',
        duration: '7h 05m',
        price: '$699',
        departure: '11:15',
        arrival: '22:20',
      },
      {
        id: 3,
        flightNumber: 'AI 302',
        route: 'Bengaluru → Sydney',
        from: 'Bengaluru',
        to: 'Sydney',
        duration: '12h 10m',
        price: '$845',
        departure: '20:05',
        arrival: '12:15',
      },
    ],
  },
  emirates: {
    name: 'Emirates',
    code: 'EK',
    theme: {
      primary: '#D71A21',
      secondary: '#E4AB2C',
      accent: '#018557',
      surface: 'rgba(228, 171, 44, 0.22)',
      gradient:
        'linear-gradient(135deg, rgba(215,26,33,0.9), rgba(228,171,44,0.52), rgba(1,133,87,0.72))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-plane-wing-seen-from-window-5171/1080p.mp4',
    subtitle:
      'Iconic long-haul luxury, polished airport-to-air arrival moments, and truly global connectivity.',
    destinations: [
      {
        city: 'Dubai',
        airport: 'DXB',
        price: '$620',
        image:
          'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
        description: 'Gold-lit skylines, desert elegance, and five-star stopovers.',
      },
      {
        city: 'Paris',
        airport: 'CDG',
        price: '$784',
        image:
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
        description: 'Fashion, art, and romantic arrivals in the city of light.',
      },
      {
        city: 'London',
        airport: 'LHR',
        price: '$801',
        image:
          'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
        description: 'Historic landmarks with first-class energy and timeless style.',
      },
      {
        city: 'New York',
        airport: 'JFK',
        price: '$918',
        image:
          'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=900&q=80',
        description: 'Skyline drama, vibrant districts, and premium transatlantic access.',
      },
    ],
    signatureRoutes: [
      { id: 'ek-route-1', from: 'Dubai', to: 'Paris', duration: '7h 20m', fare: '$784' },
      { id: 'ek-route-2', from: 'Dubai', to: 'London', duration: '7h 45m', fare: '$801' },
      { id: 'ek-route-3', from: 'Dubai', to: 'New York', duration: '13h 45m', fare: '$918' },
      { id: 'ek-route-4', from: 'Dubai', to: 'Singapore', duration: '7h 35m', fare: '$644' },
    ],
    deals: [
      { title: 'Skywards Bonus', copy: 'Earn extra miles on selected signature routes this month.' },
      { title: 'Luxury Stopover', copy: 'Hotel and airport transfer bundled for premium Dubai connections.' },
      { title: 'Chauffeur Access', copy: 'Complimentary transfer add-on for select cabin categories.' },
    ],
    testimonials: [
      { name: 'Mila Fernandez', role: 'Creative director', quote: 'The cinematic visuals and premium gradients feel made for long-haul luxury travel.' },
      { name: 'Omar Khan', role: 'Frequent international flyer', quote: 'Every CTA now actually flows to the next step, which makes the demo feel complete.' },
    ],
    flights: [
      {
        id: 1,
        flightNumber: 'EK 073',
        route: 'Dubai → Paris',
        from: 'Dubai',
        to: 'Paris',
        duration: '7h 20m',
        price: '$784',
        departure: '08:30',
        arrival: '13:50',
      },
      {
        id: 2,
        flightNumber: 'EK 001',
        route: 'Dubai → London',
        from: 'Dubai',
        to: 'London',
        duration: '7h 45m',
        price: '$801',
        departure: '12:40',
        arrival: '17:25',
      },
      {
        id: 3,
        flightNumber: 'EK 201',
        route: 'Dubai → New York',
        from: 'Dubai',
        to: 'New York',
        duration: '13h 45m',
        price: '$918',
        departure: '02:15',
        arrival: '08:00',
      },
    ],
  },
  srilankan: {
    name: 'SriLankan Airlines',
    code: 'UL',
    theme: {
      primary: '#01742F',
      secondary: '#DC001C',
      accent: '#0F1E7D',
      surface: 'rgba(1, 116, 47, 0.22)',
      gradient:
        'linear-gradient(135deg, rgba(1,116,47,0.86), rgba(220,0,28,0.58), rgba(15,30,125,0.82))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-airplane-wing-over-the-clouds-4293/1080p.mp4',
    subtitle:
      'Island warmth, scenic routes, and destination-first journeys with boutique hospitality.',
    destinations: [
      {
        city: 'Colombo',
        airport: 'CMB',
        price: '$232',
        image:
          'https://images.unsplash.com/photo-1586500036706-41963de24d8c?auto=format&fit=crop&w=900&q=80',
        description: 'Oceanfront city scenes and cultural hubs with tropical charm.',
      },
      {
        city: 'Male',
        airport: 'MLE',
        price: '$389',
        image:
          'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80',
        description: 'A lagoon-rich island arrival framed by barefoot luxury.',
      },
      {
        city: 'Bangkok',
        airport: 'BKK',
        price: '$354',
        image:
          'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=80',
        description: 'Golden temples, rooftop nights, and colorful market energy.',
      },
      {
        city: 'Melbourne',
        airport: 'MEL',
        price: '$789',
        image:
          'https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=900&q=80',
        description: 'Creative districts and cosmopolitan comfort on every arrival.',
      },
    ],
    signatureRoutes: [
      { id: 'ul-route-1', from: 'Colombo', to: 'Male', duration: '1h 35m', fare: '$232' },
      { id: 'ul-route-2', from: 'Colombo', to: 'Bangkok', duration: '3h 25m', fare: '$354' },
      { id: 'ul-route-3', from: 'Colombo', to: 'Melbourne', duration: '10h 20m', fare: '$789' },
      { id: 'ul-route-4', from: 'Colombo', to: 'Singapore', duration: '4h 10m', fare: '$402' },
    ],
    deals: [
      { title: 'Island Hopper', copy: 'Special fares for tropical multi-city itineraries and beach escapes.' },
      { title: 'Signature Meal', copy: 'Pre-reserve chef-curated onboard dining on select flights.' },
      { title: 'Window Seat Offer', copy: 'Preferred scenic seats included for limited promotional departures.' },
    ],
    testimonials: [
      { name: 'Nethmi Perera', role: 'Vacation planner', quote: 'The island-inspired palette and smooth booking path make the experience memorable.' },
      { name: 'Daniel Reeves', role: 'Photographer', quote: 'The landing page sections now feel complete, scrollable, and story-driven.' },
    ],
    flights: [
      {
        id: 1,
        flightNumber: 'UL 101',
        route: 'Colombo → Male',
        from: 'Colombo',
        to: 'Male',
        duration: '1h 35m',
        price: '$232',
        departure: '06:05',
        arrival: '06:40',
      },
      {
        id: 2,
        flightNumber: 'UL 402',
        route: 'Colombo → Bangkok',
        from: 'Colombo',
        to: 'Bangkok',
        duration: '3h 25m',
        price: '$354',
        departure: '10:15',
        arrival: '15:40',
      },
      {
        id: 3,
        flightNumber: 'UL 604',
        route: 'Colombo → Melbourne',
        from: 'Colombo',
        to: 'Melbourne',
        duration: '10h 20m',
        price: '$789',
        departure: '22:05',
        arrival: '13:25',
      },
    ],
  },
};

export const airlineOrder = ['indigo', 'airindia', 'emirates', 'srilankan'];

export const defaultSearch = {
  from: 'Bangalore',
  to: 'Dubai',
  date: '2026-04-08',
  passengers: '2 Passengers',
};

export const defaultPassenger = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  phone: '+1 202 555 0188',
};
