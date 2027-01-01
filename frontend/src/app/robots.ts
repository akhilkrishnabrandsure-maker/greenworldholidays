import type { MetadataRoute } from 'next';
import { siteLink } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: siteLink('/sitemap.xml'),
  };
}
