import { PageHeader, Section, CTA } from '@/components/ui';
import { about } from '@/content/about';
import { seo } from '@/lib/seo';
export const metadata = seo('About', '/about/', about.intro);
export default function Page() {
  return (<><PageHeader title="About" text={about.intro} />
    <Section title="Our story"><div className="max-w-2xl space-y-4 text-lg">{about.story.map(p => <p key={p}>{p}</p>)}</div></Section>
    {about.sections.map(s => <Section key={s.title} title={s.title}><p className="max-w-2xl text-lg">{s.text}</p></Section>)}<CTA /></>);
}
