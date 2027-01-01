export const ROUTES = {
  HOME: '/',
  DESTINATIONS: '/destinations',
  VEHICLES: '/vehicles',
  SERVICES: '/services',
  PACKAGES: '/packages',
  BLOG: '/blog',
  ABOUT: '/about',
  CONTACT: '/contact',
  ADMIN: '/admin',
  destinationDetail: (slug: string) => `/destinations/${slug}`,
  vehicleDetail: (slug: string) => `/vehicles/${slug}`,
  serviceDetail: (slug: string) => `/services/${slug}`,
  packageDetail: (slug: string) => `/packages/${slug}`,
};

export const VEHICLE_ALIASES: Record<string, string> = {
  innova: 'toyota-innova-crysta',
  crysta: 'toyota-innova-crysta',
  ertiga: 'maruti-ertiga',
  dzire: 'maruti-dzire',
  'tempo-traveller': 'force-traveller',
  '35-seater-bus': 'bharath-benz-glider-34',
};
