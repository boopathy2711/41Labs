import Link from 'next/link';
import { Check, Globe, AppWindow, RefreshCw } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { site } from '@/content/site';
import { packages, formatPrice } from '@/content/pricing';
import { images } from '@/content/images';
import { waLink } from '@/lib/whatsapp';
export const icons = { site: Globe, app: AppWindow, redesign: RefreshCw };
export const WhatsApp = ({ label = site.cta.button, message }: { label?: string; message?: string }) => (
  <a className="btn" href={waLink(message)} target="_blank" rel="noopener noreferrer"><FaWhatsapp className="size-5" aria-hidden />{label}</a>
);
export const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">{items.map(i => <li key={i} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-leaf" aria-hidden />{i}</li>)}</ul>
);
export const Section = ({ title, children, tone = '' }: { title: string; children: React.ReactNode; tone?: string }) => (
  <section className={`py-16 md:py-24 ${tone}`}><div className="wrap"><h2 className="mb-10 text-3xl md:text-4xl">{title}</h2>{children}</div></section>
);
export const Photo = ({ src }: { src: string }) => (<><img src={src} alt="" className="absolute inset-0 size-full object-cover" /><div className="shade" /></>);
export const PageHeader = ({ title, text }: { title: string; text?: string }) => (
  <div className="relative isolate bg-ink py-24 text-paper md:py-32"><div className="absolute inset-0 -z-10"><Photo src={images.team} /></div><div className="wrap">
    <nav aria-label="Breadcrumb" className="mb-4 text-sm"><Link href="/" className="underline">Home</Link> / <span aria-current="page">{title}</span></nav>
    <h1 className="text-4xl md:text-6xl">{title}</h1>{text && <p className="mt-4 max-w-2xl text-lg">{text}</p>}
  </div></div>
);
export const PriceCards = ({ detailed = false }) => (
  <div className="grid gap-px overflow-hidden rounded-2xl bg-husk/20 md:grid-cols-2 lg:grid-cols-4">{packages.map(p => (
    <article key={p.name} className="flex flex-col gap-4 bg-cream p-6">
      <h3 className="text-xl">{p.name}</h3>
      <p><strong className="font-display text-2xl text-palm">{formatPrice(p)}</strong><br /><span className="text-sm">{p.type === 'fixed' ? 'Fixed price' : 'Custom quotation'}</span></p>
      <p>{p.summary}</p>
      {detailed && <><p className="font-semibold">{p.pages ? `Up to ${p.pages} pages` : 'Pages as scoped'}</p><List items={p.features} />
        <div className="mt-auto"><WhatsApp label="Enquire" message={`Hi 41Labs, I am interested in the ${p.name} package.`} /></div></>}
    </article>))}
  </div>
);
export const CTA = () => (
  <section className="relative isolate bg-ink py-28 text-center text-paper md:py-40"><div className="absolute inset-0 -z-10"><Photo src={images.cta} /></div>
    <div className="wrap"><h2 className="mx-auto mb-8 max-w-3xl text-3xl md:text-6xl">{site.cta.title}</h2><WhatsApp /></div></section>
);
