import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import { constructMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { keralaItinerary } from '@/modules/blog/kerala-itinerary';
import { JsonLd } from '@/shared/components/seo/JsonLd';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: keralaItinerary.slug }];
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  if (slug !== keralaItinerary.slug) notFound();

  return constructMetadata({
    title: keralaItinerary.title,
    description: keralaItinerary.description,
    url: keralaItinerary.path,
  });
}

export default async function BlogArticle({ params }: PageProps) {
  const { slug } = await params;
  if (slug !== keralaItinerary.slug) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd data={generateBreadcrumbSchema([
        { name: 'Home', url: ROUTES.HOME },
        { name: 'Travel Guides', url: ROUTES.BLOG },
        { name: keralaItinerary.title, url: keralaItinerary.path },
      ])} />
      <h1 className="font-serif text-4xl font-bold leading-tight text-gray-900 md:text-5xl">{keralaItinerary.title}</h1>
      <p className="mt-4 text-lg text-gray-700">{keralaItinerary.description}</p>
      {keralaItinerary.days.map(day => (
        <section className="mt-8" key={day.title}>
          <h2 className="text-2xl font-bold text-gray-900">{day.title}</h2>
          <p className="mt-2 leading-relaxed text-gray-700">{day.text}</p>
          <Link className="mt-2 inline-block font-semibold text-emerald-800 underline" href={day.href}>{day.link}</Link>
        </section>
      ))}
      <Link href={ROUTES.PACKAGES} className="mt-10 inline-block rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white">
        Compare Kerala Tour Packages
      </Link>
    </article>
  );
}
