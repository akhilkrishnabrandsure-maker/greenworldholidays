import { ROUTES } from '@/constants/routes';

const slug = 'kerala-travel-itinerary';

export const keralaItinerary = {
  slug,
  path: ROUTES.BLOG + '/' + slug,
  title: '5-Day Kerala Travel Itinerary from Kochi',
  description: 'Plan five days in Kerala with a route from Kochi to Munnar, Thekkady and the Alleppey backwaters, plus tips for booking transfers and a houseboat.',
  days: [
    {
      title: 'Day 1 – Arrive in Kochi and head to Munnar',
      text: 'For an early flight, head straight to Munnar and leave the afternoon open for hotel check-in. For a late arrival, stay near Kochi and shift the hill drive to the next morning.',
      href: ROUTES.serviceDetail('airport-pickup-drop'),
      link: 'Arrange a Kochi airport transfer',
    },
    {
      title: 'Day 2 – Explore Munnar’s tea country',
      text: 'Pick a tea estate visit and a viewpoint near your stay. Leave time for the drive between stops and check access hours before leaving.',
      href: ROUTES.destinationDetail('munnar'),
      link: 'Explore Munnar',
    },
    {
      title: 'Day 3 – Continue to Thekkady',
      text: 'Travel to Thekkady and choose a spice plantation visit or a Periyar activity. Confirm reservations and check-in times before setting off.',
      href: ROUTES.destinationDetail('thekkady-wildlife'),
      link: 'See Thekkady travel options',
    },
    {
      title: 'Day 4 – Slow down in the Alleppey backwaters',
      text: 'Ask your operator about boarding times, meals and what the price includes. A day cruise leaves the evening free for a hotel stay, while an overnight houseboat needs an earlier check-in.',
      href: ROUTES.destinationDetail('alappuzha-backwaters-houseboat'),
      link: 'Explore the Alleppey backwaters',
    },
    {
      title: 'Day 5 – Return to Kochi',
      text: 'Plan your return around the airport check-in time. If you have a late departure, consider a short Fort Kochi visit and allow extra time for traffic.',
      href: ROUTES.destinationDetail('kochi-port-city-with-heritage'),
      link: 'Explore Fort Kochi',
    },
  ],
};
