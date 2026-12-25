import { PageHeader } from '@/components/ui';
import { terms } from '@/content/legal';
import { seo } from '@/lib/seo';
export const metadata = seo('Terms of Service', '/terms/');
export default function Page() {
  return (<><PageHeader title="Terms of Service" /><div className="wrap max-w-3xl space-y-8 py-14">{terms.map(b => <section key={b.title}><h2 className="mb-2 text-2xl">{b.title}</h2><p>{b.text}</p></section>)}</div></>);
}
