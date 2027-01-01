import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { constructMetadata } from '@/lib/seo';
import { keralaItinerary } from '@/modules/blog/kerala-itinerary';

export const metadata = constructMetadata({
  title: 'Kerala Travel Guides & Itineraries',
  description: 'Plan a Kerala holiday from Kochi with route ideas for Munnar, Thekkady and the Alleppey backwaters.',
  url: ROUTES.BLOG,
});

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-gray-900 md:text-5xl">Kerala Travel Guides</h1>
      <article className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
        <h2 className="text-2xl font-bold text-emerald-900">
          <Link className="hover:underline" href={keralaItinerary.path}>{keralaItinerary.title}</Link>
        </h2>
        <p className="mt-3 text-gray-700">{keralaItinerary.description}</p>
      </article>
    </section>
  );
}
