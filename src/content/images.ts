// Swap any photo here. For your own files, put them in public/images and use '/images/name.jpg'.
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`;
export const images = {
  hero: u('photo-1498050108023-c5249f4df085'),
  team: u('photo-1522071820081-009f0129c71c'),
  cta: u('photo-1497366216548-37526070297c'),
  services: { websites: u('photo-1460925895917-afdab827c52f'), apps: u('photo-1461749280684-dccba630e2f6'), redesign: u('photo-1519389950473-47ba0277781c') } as Record<string, string>,
};
export const tech = [['Next.js','nextdotjs'],['React','react'],['TypeScript','typescript'],['Tailwind CSS','tailwindcss'],['Cloudflare','cloudflare'],['GitHub','github'],['WhatsApp','whatsapp']]
  .map(([name, slug]) => ({ name, src: `https://cdn.simpleicons.org/${slug}/ffffff` }));
