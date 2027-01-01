import { Metadata } from 'next';
import { StaticImageData } from 'next/image';

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.greenworldholidays.in').origin;
const defaultImage = '/images/kerala-backwaters.jpg';

export function siteLink(path: string) {
  return new URL(path, siteUrl).href;
}

interface SEOProps {
  title: string;
  description: string;
  image?: string | StaticImageData;
  url?: string;
  noIndex?: boolean;
}

export function constructMetadata({ 
  title, 
  description, 
  image, 
  url, 
  noIndex = false 
}: SEOProps): Metadata {
  const socialTitle = title + ' | Green World Holidays';
  const imageUrl = siteLink(typeof image === 'string' ? image : image?.src || defaultImage);
  const canonical = siteLink(url || '/');

  return {
    title,
    description,
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      images: [{ url: imageUrl }],
      siteName: 'Green World Holidays',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [imageUrl],
    },
    alternates: noIndex ? undefined : { canonical },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Green World Holidays",
    "url": siteUrl,
    "@id": siteLink("/#travel-agency"),
    "description": "Kerala tour packages and chauffeur-driven car rentals from Kochi.",
    "telephone": "+91 8075438808",
    "email": "greenworldholidays@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kochi",
      "addressRegion": "Kerala",
      "addressCountry": "IN"
    }
  };
}

interface DestinationSchemaInput {
  name: string;
  description: string;
  image: string;
  district: string;
  slug: string;
  canonicalSlug?: string;
}

export function generateDestinationSchema(destination: DestinationSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "name": destination.name,
    "description": destination.description,
    "image": siteLink(destination.image),
    "url": `${siteUrl}/destinations/${destination.canonicalSlug || destination.slug}`,
    "address": {
      "@type": "PostalAddress",
      "addressRegion": destination.district,
      "addressCountry": "IN",
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${siteUrl}${item.url}`,
    })),
  };
}

interface DestinationListItemInput {
  name: string;
  slug: string;
  canonicalSlug?: string;
  description: string;
  image: string;
}

export function generateDestinationListSchema(destinations: DestinationListItemInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Popular Destinations in Kerala & South India",
    "itemListElement": destinations.map((destination, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "TouristDestination",
        "name": destination.name,
        "description": destination.description,
        "image": siteLink(destination.image),
        "url": `${siteUrl}/destinations/${destination.canonicalSlug || destination.slug}`,
      },
    })),
  };
}

export interface VehicleSchemaInput {
  name: string;
  description: string;
  image: string | StaticImageData;
  slug: string;
  category: string;
}

export function generateVehicleSchema(vehicle: VehicleSchemaInput) {
  const rawImage = typeof vehicle.image === 'string' ? vehicle.image : vehicle.image?.src;
  const image = rawImage
    ? (rawImage.startsWith('http') ? rawImage : `${siteUrl}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`)
    : siteLink(defaultImage);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": `${vehicle.category} Rental`,
    "name": vehicle.name,
    "description": vehicle.description,
    "image": image,
    "url": `${siteUrl}/vehicles/${vehicle.slug}`,
    "provider": {
      "@type": "TravelAgency",
      "@id": siteLink("/#travel-agency"),
      "name": "Green World Holidays"
    }
  };
}

export function generateVehicleListSchema(vehicles: VehicleSchemaInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Premium Vehicle Fleet in Kerala",
    "itemListElement": vehicles.map((vehicle, index) => {
      const rawImage = typeof vehicle.image === 'string' ? vehicle.image : vehicle.image?.src;
      const image = rawImage
        ? (rawImage.startsWith('http') ? rawImage : `${siteUrl}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`)
        : siteLink(defaultImage);

      return {
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Service",
          "name": vehicle.name,
          "description": vehicle.description,
          "image": image,
          "url": `${siteUrl}/vehicles/${vehicle.slug}`,
        },
      };
    }),
  };
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  image: string;
  slug: string;
  category: string;
}

export function generateServiceSchema(service: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.category,
    "name": service.name,
    "description": service.description,
    "image": siteLink(service.image),
    "url": `${siteUrl}/services/${service.slug}`,
    "provider": {
      "@type": "TravelAgency",
      "@id": siteLink("/#travel-agency"),
      "name": "Green World Holidays"
    }
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export interface PackageSchemaInput {
  name: string;
  description: string;
  image: string;
  slug: string;
  touristType?: string[];
}

export function generatePackageSchema(tourPackage: PackageSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": tourPackage.name,
    "description": tourPackage.description,
    "image": siteLink(tourPackage.image),
    "url": `${siteUrl}/packages/${tourPackage.slug}`,
    "provider": {
      "@type": "TravelAgency",
      "@id": siteLink("/#travel-agency"),
      "name": "Green World Holidays"
    },
    "touristType": tourPackage.touristType || ["Sightseeing", "Nature"]
  };
}
