import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { serviceRepository } from '@/modules/services/repository/service.repository';
import { ServiceTemplate } from '@/modules/services/pages/ServiceTemplate';
import { constructMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = await serviceRepository.getServiceBySlug(resolvedParams.slug);

  if (!service) {
    notFound();
  }

  return constructMetadata({
    title: service.slug === 'airport-pickup-drop' ? service.name : service.name + ' in Kochi',
    description: service.shortDescription,
    image: service.heroImage,
    url: `/services/${service.slug}`,
  });
}

export async function generateStaticParams() {
  const services = await serviceRepository.getAllServices();
  
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params;
  return <ServiceTemplate slug={resolvedParams.slug} />;
}
