import { AboutPage } from '@/modules/about/pages/AboutPage';
import { constructMetadata, generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo';
import { JsonLd } from '@/shared/components/seo/JsonLd';

export const metadata = constructMetadata({
  title: 'About Our Kochi Travel Agency',
  description: 'Meet Green World Holidays and learn how our Kochi team plans custom Kerala holidays, chauffeur-driven trips and group travel.',
  url: '/about',
});

export default function Page() {
  return (
    <>
      <JsonLd data={[
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ]),
      ]} />
      <AboutPage />
    </>
  );
}
