import { PageHeader, List, WhatsApp, CTA, Section } from '@/components/ui';
import { services } from '@/content/services';
import { images } from '@/content/images';
import { seo } from '@/lib/seo';
export const metadata = seo('Services', '/services/');
export default function Page() {
  return (<><PageHeader title="Services" />
    {services.map(s => <div id={s.id} key={s.id}><Section title={s.name}><div className="grid gap-8 md:grid-cols-2">
      <div><img src={images.services[s.id]} alt="" loading="lazy" className="mb-6 aspect-video w-full rounded-2xl object-cover" /><p className="mb-6 text-lg">{s.description}</p><WhatsApp label="Discuss this service" message={s.message} /></div>
      <div><p className="mb-3 font-semibold">Possible features, depending on scope</p><List items={s.features} /></div></div></Section></div>)}
    <CTA /></>);
}
