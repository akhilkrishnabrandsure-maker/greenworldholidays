import React from 'react';
import { constructMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/shared/components/seo/JsonLd';
import { PackagesLandingHero } from '@/modules/packages/components/landing/PackagesLandingHero';
import { WhyGreenWorld } from '@/modules/packages/components/landing/WhyGreenWorld';
import { FeaturedPackages } from '@/modules/packages/components/landing/FeaturedPackages';
import { PopularDestinations } from '@/modules/packages/components/landing/PopularDestinations';
import { IncludedExperiences } from '@/modules/packages/components/landing/IncludedExperiences';
import { RecommendedFleet } from '@/modules/packages/components/landing/RecommendedFleet';
import { HowItWorksTimeline } from '@/modules/packages/components/landing/HowItWorksTimeline';
import { Testimonials } from '@/modules/home/components/Testimonials';
import { PackagesLandingFAQ } from '@/modules/packages/components/landing/PackagesLandingFAQ';
import { PackagesCTA } from '@/modules/packages/components/landing/PackagesCTA';

export const metadata = constructMetadata({
  title: 'Kerala Tour Packages for Families, Couples & Groups',
  description: 'Compare Kerala tour packages for families, couples and groups. Plan Munnar sightseeing, Alleppey houseboats and transport from Kochi with a custom quote.',
  url: '/packages',
});

export default function PackagesLandingPage() {
  return (
    <div className="flex min-h-screen flex-col w-full overflow-hidden bg-cream">
      <PackagesLandingHero />
      <WhyGreenWorld />
      <FeaturedPackages />
      <PopularDestinations />
      <IncludedExperiences />
      <RecommendedFleet />
      <HowItWorksTimeline />
      
      {/* Reusing Home Testimonials section */}
      <Testimonials />
      
      <PackagesLandingFAQ />
      <PackagesCTA />
      
      <JsonLd data={generateBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Tour Packages', url: '/packages' },
      ])} />
    </div>
  );
}
