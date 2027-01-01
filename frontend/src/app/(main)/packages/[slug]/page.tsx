import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { packageRepository } from '@/modules/packages/repository/package.repository';
import { PackageTemplate } from '@/modules/packages/pages/PackageTemplate';
import { constructMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const tourPackage = await packageRepository.getPackageBySlug(resolvedParams.slug);

  if (!tourPackage) {
    notFound();
  }

  return constructMetadata({
    title: tourPackage.seo?.title || (tourPackage.slug === 'kerala-tour-packages'
      ? 'Kerala Family Tour Packages & Private Trips'
      : tourPackage.name + ' in Kerala'),
    description: tourPackage.seo?.description || tourPackage.shortDescription,
    image: tourPackage.heroImage,
    url: `/packages/${tourPackage.slug}`,
  });
}

export async function generateStaticParams() {
  const packages = await packageRepository.getAllPackages();
  
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export default async function PackagePage({ params }: PageProps) {
  const resolvedParams = await params;
  return <PackageTemplate slug={resolvedParams.slug} />;
}
