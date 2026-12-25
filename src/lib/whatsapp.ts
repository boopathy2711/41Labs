import { site } from '@/content/site';
export function waLink(message = site.message) {
  const n = /^\d+$/.test(site.whatsapp) ? site.whatsapp : '';
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}
