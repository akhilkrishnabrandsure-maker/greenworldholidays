import { Metadata } from 'next';
import DestinationsListPage from '@/modules/destinations/pages/DestinationsListPage';
import { constructMetadata } from '@/lib/seo';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = constructMetadata({
  title: 'Kerala Tourist Places & South India Destinations',
  description: 'Explore Kerala tourist places including Munnar, Alleppey, Wayanad, Thekkady and Fort Kochi. Compare destinations for your Kerala or South India itinerary.',
  url: ROUTES.DESTINATIONS,
});

export default function Page() {
  return <DestinationsListPage />;
}
