import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DestinationTemplate from '@/modules/destinations/pages/DestinationTemplate';
import { destinationRepository } from '@/modules/destinations/repository/destination.repository';
import { constructMetadata } from '@/lib/seo';
import { ROUTES } from '@/constants/routes';

interface DestinationPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const destinations = await destinationRepository.getAll();
  return destinations.map(({ slug, canonicalSlug }) => ({ slug: canonicalSlug || slug }));
}

export async function generateMetadata({ params }: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = await destinationRepository.getBySlug(slug);

  if (!destination) {
    notFound();
  }

  const canonicalUrl = destination.canonicalSlug
    ? ROUTES.destinationDetail(destination.canonicalSlug)
    : ROUTES.destinationDetail(destination.slug);

  return constructMetadata({
    title: destination.seo?.title || `${destination.name} Travel Guide`,
    description: destination.seo?.description || destination.description,
    image: destination.heroImage || destination.image,
    url: canonicalUrl,
  });
}

export default async function DestinationSlugPage({ params }: DestinationPageProps) {
  const { slug } = await params;
  const destination = await destinationRepository.getBySlug(slug);

  if (!destination) {
    notFound();
  }

  const relatedDestinations = await destinationRepository.getRelated(destination.slug);

  return (
    <DestinationTemplate destination={destination} relatedDestinations={relatedDestinations} />
  );
}
