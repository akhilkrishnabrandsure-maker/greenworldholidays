import { Metadata } from 'next';
import VehiclesListPage from '@/modules/vehicles/pages/VehiclesListPage';
import { constructMetadata } from '@/lib/seo';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = constructMetadata({
  title: 'Kochi Car Rental with Driver',
  description: 'Compare chauffeur-driven car rentals in Kochi, from Innova Crysta and Ertiga to Tempo Traveller, Urbania and coaches for Kerala trips.',
  url: ROUTES.VEHICLES,
});

export default function Page() {
  return <VehiclesListPage />;
}
