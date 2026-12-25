import { PageHeader, Section, WhatsApp } from '@/components/ui';
import { site } from '@/content/site';
import { seo } from '@/lib/seo';
export const metadata = seo('Contact', '/contact/');
export default function Page() {
  return (<><PageHeader title="Contact" text="Tell us about your business and what you want to build." />
    <Section title="Message us on WhatsApp"><WhatsApp />
      <dl className="mt-10 space-y-4"><div><dt className="font-semibold">Email</dt><dd>{site.email}</dd></div>
      <div><dt className="font-semibold">Expected response time</dt><dd>{site.responseTime}</dd></div></dl></Section></>);
}
