/**
 * Editorial metadata for the six existing service categories.
 * Category keys match sql/sample.sql exactly.
 */
export const SERVICE_CATEGORIES = [
  {
    id: 'Cleaning',
    num: '01',
    room: 'Living Room',
    tagline: 'Fresh spaces, less effort.',
    bg: '#E8EEE6',
    accent: '#356D59'
  },
  {
    id: 'Electrical',
    num: '02',
    room: 'Lighting',
    tagline: 'Keep everything connected.',
    bg: '#F3E7D2',
    accent: '#A97828'
  },
  {
    id: 'Plumbing',
    num: '03',
    room: 'Kitchen',
    tagline: 'From leaks to installations.',
    bg: '#DDE8EC',
    accent: '#2D6073'
  },
  {
    id: 'Carpentry',
    num: '04',
    room: 'Cabinetry',
    tagline: 'Made to fit your home.',
    bg: '#EFE4D6',
    accent: '#855739'
  },
  {
    id: 'AC Repair',
    num: '05',
    room: 'Bedroom',
    tagline: 'Comfort in every season.',
    bg: '#E2ECEA',
    accent: '#246461'
  },
  {
    id: 'Painting',
    num: '06',
    room: 'Feature Wall',
    tagline: 'A fresh perspective.',
    bg: '#F3E6DF',
    accent: '#B56343'
  }
];

export const SERVICE_BY_CATEGORY = Object.fromEntries(
  SERVICE_CATEGORIES.map((item) => [item.id, item])
);
