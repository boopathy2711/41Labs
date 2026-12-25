import type { Metadata } from 'next';
import { site } from '@/content/site';
export const seo = (title: string, path: string, description = site.description): Metadata => ({
  title, description, alternates: { canonical: path },
  openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, locale: 'en_IN', type: 'website' },
});
