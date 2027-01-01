import { constructMetadata } from '@/lib/seo';

const credits = [
  {
    "title": "Eravikulam National Park",
    "author": "S barath prabu",
    "source": "https://commons.wikimedia.org/wiki/File:Nilgiri_tahr_in_munnar.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "label": "CC BY-SA 4.0"
  },
  {
    "title": "Mattupetty Dam reservoir",
    "author": "Sumittchavan",
    "source": "https://commons.wikimedia.org/wiki/File:Mattupetty_Dam_reservoir%2C_Munnar%2CKerala%2C_India.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "label": "CC BY-SA 4.0"
  },
  {
    "title": "Munnar Tea Museum",
    "author": "Jean-Pierre Dalbéra",
    "source": "https://commons.wikimedia.org/wiki/File:Le_mus%C3%A9e_du_th%C3%A9_(Munnar%2C_Inde)_(13694719014).jpg",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "label": "CC BY 2.0"
  },
  {
    "title": "Anamudi from Rajamala",
    "author": "Jiths",
    "source": "https://commons.wikimedia.org/wiki/File:View_of_Anamudi_from_Rajamala%2C_Munnar.jpg",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "label": "CC BY 2.0"
  },
  {
    "title": "Attukad Waterfalls",
    "author": "Hari K Patibanda",
    "source": "https://commons.wikimedia.org/wiki/File:Attukadu_Waterfalls_(28145870673).jpg",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "label": "CC BY 2.0"
  },
  {
    "title": "Periyar Lake, Thekkady",
    "author": "SDDEY",
    "source": "https://commons.wikimedia.org/wiki/File:Periyar_Lake_01.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "label": "CC BY-SA 4.0"
  },
  {
    "title": "Banasura Sagar reservoir, Wayanad",
    "author": "Challiyan",
    "source": "https://commons.wikimedia.org/wiki/File:Banasura_sagar_reservoir.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "label": "CC BY-SA 3.0"
  }
];

export const metadata = constructMetadata({
  title: 'Image Credits',
  description: 'Photographer credits and licenses for destination photos.',
  url: '/image-credits',
  noIndex: true,
});

export default function ImageCreditsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-gray-900">Image Credits</h1>
      <p className="mt-4 text-gray-700">These destination photographs were resized and compressed for the website. The license shown applies to each web version.</p>
      <ul className="mt-8 divide-y divide-gray-200">
        {credits.map(credit => (
          <li key={credit.source} className="py-4 text-gray-700">
            <a href={credit.source} className="font-semibold text-emerald-900 underline">{credit.title}</a>
            {' by '}{credit.author}{' · '}
            <a href={credit.license} className="text-emerald-900 underline">{credit.label}</a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-gray-700">The Kerala group tour, corporate transport and wedding transport images are illustrations.</p>
    </section>
  );
}
