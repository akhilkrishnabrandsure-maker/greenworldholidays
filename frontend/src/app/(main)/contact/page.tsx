import { ContactPage } from '@/modules/contact/pages/ContactPage';
import { constructMetadata, generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo';
import { JsonLd } from '@/shared/components/seo/JsonLd';

export const metadata = constructMetadata({
  title: 'Contact Our Kochi Travel & Car Rental Team',
  description: 'Ask Green World Holidays in Kochi for a Kerala tour, airport transfer or car rental quote. Reach our team by phone, WhatsApp or email.',
  url: '/contact',
});

export default function Page() {
  return (
    <>
      <JsonLd data={[
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ]),
      ]} />
      <ContactPage />
    </>
  );
}
