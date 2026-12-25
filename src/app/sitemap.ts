import { site } from '@/content/site';
export const dynamic = 'force-static';
export default function sitemap() { return ['/','/services/','/pricing/','/about/','/contact/','/privacy-policy/','/terms/'].map(p => ({ url: site.domain + p })); }
