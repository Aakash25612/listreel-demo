export const DEMO_PASSWORD = 'demo123';

export const listings = [
  {
    id: 't1',
    title: 'Glass Loft · Tribeca',
    location: 'New York, NY',
    photos: 24,
    rooms: 6,
    views: 1842,
    status: 'live',
    rating: 4.97,
    cover: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    created: 'Jun 10, 2026',
    shareUrl: 'listreel.app/t/glass-loft-tribeca',
  },
  {
    id: 't2',
    title: 'Cliffside Villa · Oia',
    location: 'Santorini, Greece',
    photos: 31,
    rooms: 8,
    views: 3291,
    status: 'live',
    rating: 4.99,
    cover: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    created: 'Jun 4, 2026',
    shareUrl: 'listreel.app/t/cliffside-oia',
  },
  {
    id: 't3',
    title: 'Alpine Chalet · Aspen',
    location: 'Colorado, USA',
    photos: 18,
    rooms: 5,
    views: 967,
    status: 'live',
    rating: 4.95,
    cover: 'https://images.unsplash.com/photo-1518780669617-9e8ed325d88e?w=800&q=80',
    created: 'May 28, 2026',
    shareUrl: 'listreel.app/t/alpine-aspen',
  },
  {
    id: 't4',
    title: 'Malibu Beach House',
    location: 'California, USA',
    photos: 14,
    rooms: 0,
    views: 0,
    status: 'processing',
    rating: null,
    cover: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
    created: 'Jun 16, 2026',
    shareUrl: null,
  },
];

export const tourRooms = {
  t1: [
    {
      id: 'living',
      name: 'Living room',
      panorama: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2800&h=1400&fit=crop&crop=entropy&q=85',
      hotspots: [{ x: 72, y: 45, target: 'kitchen', label: 'Kitchen' }],
    },
    {
      id: 'kitchen',
      name: 'Kitchen',
      panorama: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=2800&h=1400&fit=crop&crop=entropy&q=85',
      hotspots: [{ x: 28, y: 50, target: 'bedroom', label: 'Primary suite' }],
    },
    {
      id: 'bedroom',
      name: 'Primary suite',
      panorama: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=2800&h=1400&fit=crop&crop=entropy&q=85',
      hotspots: [{ x: 55, y: 40, target: 'bath', label: 'Ensuite bath' }],
    },
    {
      id: 'bath',
      name: 'Ensuite bath',
      panorama: 'https://images.unsplash.com/photo-1620626011761-996317578c31?w=2800&h=1400&fit=crop&crop=entropy&q=85',
      hotspots: [{ x: 40, y: 55, target: 'living', label: 'Living room' }],
    },
    {
      id: 'terrace',
      name: 'Private terrace',
      panorama: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2800&h=1400&fit=crop&crop=entropy&q=85',
      hotspots: [],
    },
    {
      id: 'entry',
      name: 'Entry',
      panorama: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2800&h=1400&fit=crop&crop=entropy&q=85',
      hotspots: [{ x: 60, y: 48, target: 'living', label: 'Living room' }],
    },
  ],
};

export const aiSteps = [
  { label: 'Analyzing photo geometry', duration: 1200 },
  { label: 'Detecting room boundaries', duration: 1400 },
  { label: 'Building depth map', duration: 1600 },
  { label: 'Stitching 360° scenes', duration: 1800 },
  { label: 'Placing navigation hotspots', duration: 1000 },
  { label: 'Optimizing for web & mobile', duration: 800 },
];

export const stats = {
  totalViews: 6100,
  avgEngagement: '+34%',
  bookingLift: '2.1×',
  toursLive: 3,
};

export const uploadPhotos = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200&q=70',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=200&q=70',
  'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=200&q=70',
  'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=200&q=70',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200&q=70',
  'https://images.unsplash.com/photo-1620626011761-996317578c31?w=200&q=70',
];
