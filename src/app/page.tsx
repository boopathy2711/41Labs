import Link from 'next/link';
import { Section, PriceCards, CTA, WhatsApp, List, Photo } from '@/components/ui';
import { site } from '@/content/site';
import { services } from '@/content/services';
import { about } from '@/content/about';
import { images, tech } from '@/content/images';
import { seo } from '@/lib/seo';
export const metadata = seo('41Labs', '/');
export default function Home() {
  return (<>
    <section className="relative isolate overflow-hidden">
      <div className="absolute -right-40 -top-40 -z-10 size-[44rem] rounded-full bg-[#2FB565]/35 blur-[140px]" aria-hidden />
      <div className="wrap grid min-h-[calc(100svh-6rem)] items-center gap-8 py-12 lg:grid-cols-[1.25fr_1fr]">
        <div><p className="glass inline-block px-5 py-3 text-sm">{site.badge}</p>
          <h1 className="mt-6 text-[clamp(2rem,8.5vw,4rem)] lg:text-[3.5rem] xl:text-[4.25rem] !font-extrabold uppercase leading-[1.05]">
            {site.headline.split(' ').map((w, i, all) => <span key={w} className="block">{i === all.length - 1
              ? <span className="text-[0.82em]"><span className="text-palm">[ </span><span className="shine">{w}</span><span className="text-palm"> ]</span></span>
              : <span className="shine">{w}</span>}</span>)}</h1>
          <p className="mt-6 max-w-xl text-lg text-paper/85">{site.description}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row"><WhatsApp label={site.cta.primary} /><Link href="/services/" className="glass px-7 py-3.5 text-center font-semibold">{site.cta.secondary}</Link></div></div>
        <img src="/hero.webp" alt="" width="900" height="900" className="float mx-auto w-full max-w-sm lg:max-w-none" />
      </div>
      <div className="wrap pb-10"><div className="glass mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 p-4 sm:flex-row sm:pl-7"><p>{site.tagline}. Tell us what you want to build.</p><WhatsApp /></div></div>
    </section>
    <section aria-label="Technologies we work with" className="bg-cream py-8"><ul className="wrap grid grid-cols-2 gap-5 sm:grid-cols-4 lg:flex lg:justify-between">{tech.map(t => <li key={t.name} className="flex items-center gap-2 font-semibold"><img src={t.src} alt="" width="28" height="28" />{t.name}</li>)}</ul></section>
    <Section title="What we build"><div className="grid gap-6 lg:grid-cols-3">{services.map(s => (
      <article key={s.id} className="relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-7 text-paper">
        <img src={images.services[s.id]} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/10" />
        <h3 className="text-3xl">{s.name}</h3><p className="my-4">{s.description}</p>
        <Link href={`/services/#${s.id}`} className="font-semibold text-leaf underline">Learn more<span className="sr-only"> about {s.name}</span></Link>
      </article>))}</div></Section>
    <section className="grid lg:grid-cols-2">
      <img src={images.team} alt="People working together around laptops" loading="lazy" className="size-full min-h-72 object-cover" />
      <div className="px-5 py-16 text-lg md:px-14 md:py-24"><h2 className="mb-6 text-3xl md:text-4xl">Why choose {site.name}?</h2><p className="mb-6">{about.intro}</p><List items={about.why} /></div></section>
    <Section title="How we work" tone="bg-cream"><ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{about.process.map((p, i) => <li key={p.title} className="border-t-4 border-leaf pt-4"><h3 className="text-xl">{i + 1}. {p.title}</h3><p className="mt-2 text-paper/80">{p.text}</p></li>)}</ol></Section>
    <Section title="Pricing"><PriceCards /><Link href="/pricing/" className="mt-6 inline-block font-semibold text-palm underline">Compare packages</Link></Section>
    <CTA />
  </>);
}
