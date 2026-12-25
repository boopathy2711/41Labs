import { PageHeader, PriceCards, Section, CTA } from '@/components/ui';
import { packages, pricingNotes, hosting, formatPrice } from '@/content/pricing';
import { seo } from '@/lib/seo';
export const metadata = seo('Pricing', '/pricing/');
export default function Page() {
  const rows = [['Price', ...packages.map(formatPrice)], ['Page limit', ...packages.map(p => p.pages ? `Up to ${p.pages}` : 'As scoped')],
    ['User login', ...packages.map(p => p.login)], ['Admin dashboard', ...packages.map(p => p.admin)], ['Application database', ...packages.map(p => p.database)]];
  return (<><PageHeader title="Pricing" text="Three fixed-price packages and a custom quotation." />
    <Section title="Packages"><PriceCards detailed /></Section>
    <Section title="Compare"><p className="mb-2 text-sm md:hidden">Swipe sideways to see all packages.</p>
      <div className="overflow-x-auto" tabIndex={0}><table className="w-full min-w-[44rem] text-left">
        <thead><tr><th className="p-3">Feature</th>{packages.map(p => <th key={p.name} className="p-3">{p.name}</th>)}</tr></thead>
        <tbody>{rows.map(([h, ...c]) => <tr key={h} className="border-t border-husk/20"><th scope="row" className="p-3">{h}</th>{c.map((v, i) => <td key={i} className="p-3">{v}</td>)}</tr>)}</tbody></table></div></Section>
    <Section title="Hosting, domain and extras" tone="bg-cream">{pricingNotes.map(n => <p key={n} className="mb-3 max-w-3xl">{n}</p>)}
      {hosting.annualPrice && <p>Annual managed hosting: {hosting.annualPrice}. {hosting.renewal}</p>}</Section><CTA /></>);
}
