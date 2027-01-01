import type { NextConfig } from "next";
import { ROUTES, VEHICLE_ALIASES } from "./src/constants/routes";

const nextConfig: NextConfig = {
  async redirects() {
    const destinationAliases = [
      ['munnar-hill-station', 'munnar'],
      ['alleppey', 'alappuzha-backwaters-houseboat'],
      ['alappuzha', 'alappuzha-backwaters-houseboat'],
      ['kochi', 'kochi-port-city-with-heritage'],
      ['thekkady', 'thekkady-wildlife'],
      ['athirapally', 'athirapally-waterfalls'],
      ['kovalam', 'kovalam-beach-paradise'],
      ['kanyakumari', 'kanyakumari-lands-end'],
      ['madurai', 'madurai-temple-city'],
      ['wayanad', 'wayanad-green-paradise'],
      ['bekal', 'bekal-fort-bakel-kotta'],
    ];

    return [
      ...destinationAliases.map(([oldSlug, slug]) => ({
        source: ROUTES.destinationDetail(oldSlug),
        destination: ROUTES.destinationDetail(slug),
        permanent: true,
      })),
      ...Object.entries(VEHICLE_ALIASES).map(([oldSlug, slug]) => ({
        source: ROUTES.vehicleDetail(oldSlug),
        destination: ROUTES.vehicleDetail(slug),
        permanent: true,
      })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
