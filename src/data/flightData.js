export const airlineContent = {
  indigo: {
    name: 'IndiGo',
    theme: {
      primary: '#001B94',
      secondary: '#03137C',
      accent: '#8db3ff',
      surface: 'rgba(3, 19, 124, 0.3)',
      gradient: 'linear-gradient(135deg, rgba(0,27,148,0.88), rgba(3,19,124,0.56), rgba(15,23,42,0.88))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-clouds-from-an-airplane-window-1560109805460?download=1080p',
    subtitle:
      'Premium comfort, seamless routes, and curated escapes built for fast-moving travelers.',
    destinations: [
      {
        city: 'Chennai',
        price: '$149',
        image:
          'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80',
        description: 'Sun-kissed coastlines, classical heritage, and nonstop city energy.',
      },
      {
        city: 'Delhi',
        price: '$171',
        image:
          'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80',
        description: 'Historic landmarks, culinary hotspots, and bustling bazaars.',
      },
      {
        city: 'Bangalore',
        price: '$156',
        image:
          'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80',
        description: 'Garden city vibes paired with innovation and nightlife.',
      },
      {
        city: 'Mumbai',
        price: '$188',
        image:
          'https://images.unsplash.com/photo-1526481280695-3c4691d1c2ff?auto=format&fit=crop&w=900&q=80',
        description: 'Iconic skyline, seaside glamour, and endless entertainment.',
      },
    ],
    flights: [
      { id: 1, route: 'Chennai → Delhi', duration: '2h 45m', price: '$149', departure: '06:30', arrival: '09:15' },
      { id: 2, route: 'Bangalore → Mumbai', duration: '1h 50m', price: '$156', departure: '09:20', arrival: '11:10' },
      { id: 3, route: 'Delhi → Goa', duration: '2h 30m', price: '$164', departure: '13:10', arrival: '15:40' },
    ],
  },
  airindia: {
    name: 'Air India',
    theme: {
      primary: '#ed1b23',
      secondary: '#ffffff',
      accent: '#ffd6d6',
      surface: 'rgba(237, 27, 35, 0.22)',
      gradient: 'linear-gradient(135deg, rgba(237,27,35,0.9), rgba(124,10,15,0.68), rgba(15,23,42,0.92))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-aerial-view-of-city-at-night-1564369804527?download=1080p',
    subtitle:
      'Flagship elegance meets worldwide connectivity with timeless hospitality and refined service.',
    destinations: [
      {
        city: 'Tokyo',
        price: '$699',
        image:
          'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=900&q=80',
        description: 'A dazzling mix of tradition, cuisine, and cutting-edge city life.',
      },
      {
        city: 'Singapore',
        price: '$512',
        image:
          'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80',
        description: 'Sky gardens, waterfront luxury, and world-class shopping.',
      },
      {
        city: 'Sydney',
        price: '$845',
        image:
          'https://images.unsplash.com/photo-1506973035872-a4ec16b8d23f?auto=format&fit=crop&w=900&q=80',
        description: 'Harbour views, golden beaches, and unforgettable adventures.',
      },
      {
        city: 'San Francisco',
        price: '$921',
        image:
          'https://images.unsplash.com/photo-1521464302861-ce943915d1c3?auto=format&fit=crop&w=900&q=80',
        description: 'Golden Gate panoramas and a bold, creative urban spirit.',
      },
    ],
    flights: [
      { id: 1, route: 'Mumbai → Singapore', duration: '5h 35m', price: '$512', departure: '07:45', arrival: '15:20' },
      { id: 2, route: 'Delhi → Tokyo', duration: '7h 05m', price: '$699', departure: '11:15', arrival: '22:20' },
      { id: 3, route: 'Bengaluru → Sydney', duration: '12h 10m', price: '$845', departure: '20:05', arrival: '12:15' },
    ],
  },
  emirates: {
    name: 'Emirates',
    theme: {
      primary: '#D71A21',
      secondary: '#E4AB2C',
      accent: '#018557',
      surface: 'rgba(228, 171, 44, 0.22)',
      gradient: 'linear-gradient(135deg, rgba(215,26,33,0.9), rgba(228,171,44,0.5), rgba(1,133,87,0.68))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-plane-wing-seen-from-window-5171/1080p.mp4',
    subtitle:
      'Luxury cabins, iconic long-haul journeys, and unforgettable arrivals across global capitals.',
    destinations: [
      {
        city: 'Dubai',
        price: '$620',
        image:
          'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
        description: 'Futuristic skylines, desert escapes, and world-renowned experiences.',
      },
      {
        city: 'Paris',
        price: '$784',
        image:
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
        description: 'Romantic boulevards, art museums, and timeless landmarks.',
      },
      {
        city: 'London',
        price: '$801',
        image:
          'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
        description: 'Classic architecture, royal heritage, and modern city culture.',
      },
      {
        city: 'New York',
        price: '$918',
        image:
          'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=900&q=80',
        description: 'Sky-high ambition, iconic neighborhoods, and endless energy.',
      },
    ],
    flights: [
      { id: 1, route: 'Dubai → Paris', duration: '7h 20m', price: '$784', departure: '08:30', arrival: '13:50' },
      { id: 2, route: 'Dubai → London', duration: '7h 45m', price: '$801', departure: '12:40', arrival: '17:25' },
      { id: 3, route: 'Dubai → New York', duration: '13h 45m', price: '$918', departure: '02:15', arrival: '08:00' },
    ],
  },
  srilankan: {
    name: 'SriLankan Airlines',
    theme: {
      primary: '#01742F',
      secondary: '#DC001C',
      accent: '#0F1E7D',
      surface: 'rgba(1, 116, 47, 0.22)',
      gradient: 'linear-gradient(135deg, rgba(1,116,47,0.86), rgba(220,0,28,0.56), rgba(15,30,125,0.82))',
    },
    video: 'https://cdn.coverr.co/videos/coverr-airplane-wing-over-the-clouds-4293/1080p.mp4',
    subtitle:
      'Island-inspired service, warm hospitality, and scenic routes to extraordinary destinations.',
    destinations: [
      {
        city: 'Colombo',
        price: '$232',
        image:
          'https://images.unsplash.com/photo-1586500036706-41963de24d8c?auto=format&fit=crop&w=900&q=80',
        description: 'Tropical coastlines, heritage districts, and vibrant local flavors.',
      },
      {
        city: 'Male',
        price: '$389',
        image:
          'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80',
        description: 'Crystal lagoons, overwater escapes, and barefoot luxury.',
      },
      {
        city: 'Bangkok',
        price: '$354',
        image:
          'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=80',
        description: 'Golden temples, rooftop dining, and buzzing street scenes.',
      },
      {
        city: 'Melbourne',
        price: '$789',
        image:
          'https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=900&q=80',
        description: 'Laneway culture, coastal drives, and cosmopolitan style.',
      },
    ],
    flights: [
      { id: 1, route: 'Colombo → Male', duration: '1h 35m', price: '$232', departure: '06:05', arrival: '06:40' },
      { id: 2, route: 'Colombo → Bangkok', duration: '3h 25m', price: '$354', departure: '10:15', arrival: '15:40' },
      { id: 3, route: 'Colombo → Melbourne', duration: '10h 20m', price: '$789', departure: '22:05', arrival: '13:25' },
    ],
  },
};

export const airlineOrder = ['indigo', 'airindia', 'emirates', 'srilankan'];
