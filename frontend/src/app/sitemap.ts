import type { MetadataRoute } from 'next';
import { ROUTES } from '@/constants/routes';
import { siteLink } from '@/lib/seo';
import { destinationRepository } from '@/modules/destinations/repository/destination.repository';
import { packageRepository } from '@/modules/packages/repository/package.repository';
import { serviceRepository } from '@/modules/services/repository/service.repository';
import { vehicleRepository } from '@/modules/vehicles/repository/vehicle.repository';
import { keralaItinerary } from '@/modules/blog/kerala-itinerary';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, packages, services, vehicles] = await Promise.all([
    destinationRepository.getAll(),
    packageRepository.getAllPackages(),
    serviceRepository.getAllServices(),
    vehicleRepository.getAll(),
  ]);

  const paths = [
    ROUTES.HOME, ROUTES.DESTINATIONS, ROUTES.VEHICLES, ROUTES.SERVICES,
    ROUTES.PACKAGES, ROUTES.BLOG, ROUTES.ABOUT, ROUTES.CONTACT,
    keralaItinerary.path,
    ...destinations.map(item => ROUTES.destinationDetail(item.canonicalSlug || item.slug)),
    ...packages.map(item => ROUTES.packageDetail(item.slug)),
    ...services.map(item => ROUTES.serviceDetail(item.slug)),
    ...vehicles.map(item => ROUTES.vehicleDetail(item.slug)),
  ];

  return paths.map(path => ({ url: siteLink(path) }));
}
