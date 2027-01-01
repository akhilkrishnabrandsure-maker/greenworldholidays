import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { constructMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { serviceRepository } from '@/modules/services/repository/service.repository';
import { AppImage } from '@/shared/components/display/AppImage';
import { JsonLd } from '@/shared/components/seo/JsonLd';

export const metadata = constructMetadata({
  title: 'Kochi Airport Transfers, Corporate & Wedding Transport',
  description: 'Explore airport transfers from Kochi, wedding transportation and corporate travel. Compare transport options and ask for a quote for your route.',
  url: ROUTES.SERVICES,
  image: '/images/kochi-airport-transfer.jpg',
});

export default async function ServicesPage() {
  const services = await serviceRepository.getAllServices();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd data={generateBreadcrumbSchema([
        { name: 'Home', url: ROUTES.HOME },
        { name: 'Services', url: ROUTES.SERVICES },
      ])} />
      <h1 className="font-serif text-4xl font-bold text-gray-900 md:text-5xl">Transport Services in Kochi</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-700">
        Arrange airport pickups, business transfers and wedding transport. Choose a service below or compare the <Link className="font-semibold text-emerald-800 underline" href={ROUTES.VEHICLES}>chauffeur-driven fleet</Link>.
      </p>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map(service => (
          <li key={service.slug} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <Link href={ROUTES.serviceDetail(service.slug)} className="block h-full hover:bg-emerald-50">
              <div className="relative aspect-video">
                <AppImage src={service.heroImage} alt={service.heroImageAlt || ""} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900">{service.name}</h2>
                <p className="mt-2 text-gray-700">{service.shortDescription}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
