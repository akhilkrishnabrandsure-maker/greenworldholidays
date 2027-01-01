import HomePage from '@/modules/home/pages/HomePage';
import { constructMetadata } from '@/lib/seo';

export const metadata = constructMetadata({
  title: 'Kochi Travel Agency for Kerala Tours & Car Hire',
  description: 'Plan a Kerala holiday with a Kochi travel agency. Explore custom tours, Munnar tea hills and Alleppey backwaters, or book a chauffeured car.',
  url: '/',
});

export default function Page() {
  return <HomePage />;
}

