import type { Metadata } from 'next';
import Link from 'next/link';
import { Manrope, Inter } from 'next/font/google';
import { Menu } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { Logo } from '@/components/Logo';
import { site, nav } from '@/content/site';
import { waLink } from '@/lib/whatsapp';
import './globals.css';
const head = Manrope({ subsets: ['latin'], variable: '--f-head' });
const body = Inter({ subsets: ['latin'], variable: '--f-body' });
export const metadata: Metadata = { metadataBase: new URL(site.domain), title: { default: `${site.name}: ${site.headline}`, template: `%s | ${site.name}` }, description: site.description };
export default function Layout({ children }: { children: React.ReactNode }) {
  // Plain <a> in the mobile menu so it closes on navigation.
  return (<html lang="en" className={`${head.variable} ${body.variable}`}><body>
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <header className="sticky top-0 z-30 bg-ink/95 text-paper backdrop-blur"><div className="wrap flex items-center justify-between py-3">
      <Link href="/" ><Logo /></Link>
      <nav aria-label="Main" className="glass hidden gap-7 px-7 py-3 md:flex">{nav.map(([l, h]) => <Link key={h} href={h} className="hover:underline">{l}</Link>)}</nav>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn hidden lg:inline-flex">Get started</a>
      <details className="relative md:hidden"><summary className="list-none p-2" aria-label="Menu"><Menu /></summary>
        <nav aria-label="Mobile" className="absolute right-0 z-20 w-48 rounded-xl border border-husk bg-ink p-2 shadow-xl">{nav.map(([l, h]) => <a key={h} href={h} className="block p-3">{l}</a>)}</nav></details>
    </div></header>
    <main id="main">{children}</main>
    <footer className="border-t border-white/10 py-12 pb-28 text-paper"><div className="wrap grid gap-6 md:grid-cols-3">
      <div><Logo /><p className="mt-3">{site.tagline}</p></div>
      <nav aria-label="Footer" className="flex flex-col gap-2">{[...nav, ['Privacy Policy','/privacy-policy/'], ['Terms of Service','/terms/']].map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
      <div className="flex flex-col gap-2"><a href={`mailto:${site.email}`}>{site.email}</a>{site.social.map(s => <a key={s.url} href={s.url}>{s.label}</a>)}<p className="text-sm">{site.copyright}</p></div>
    </div></footer>
    <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="btn fixed bottom-4 right-4 !p-4 shadow-lg"><FaWhatsapp className="size-7" aria-hidden /></a>
  </body></html>);
}
