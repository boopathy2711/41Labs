import type { Package } from '@/types/content';
export const packages: Package[] = [
  { name: 'Launch Website', price: 5999, type: 'fixed', pages: 5, summary: 'A professional online presence for individuals and small businesses.',
    features: ['Responsive design','Contact details','WhatsApp integration','Contact enquiry option','Basic SEO'], login: 'No', admin: 'No', database: 'No' },
  { name: 'Business Website', price: 12999, type: 'fixed', pages: 10, summary: 'A more comprehensive website for growing businesses.',
    features: ['Everything in Launch','Gallery or portfolio sections','Service or product listings','Enhanced enquiry functionality'], login: 'No', admin: 'No', database: 'Not by default' },
  { name: 'Professional Website', price: 24999, type: 'fixed', pages: 15, summary: 'Advanced content management and agreed business functionality.',
    features: ['Everything in Business','Admin dashboard for agreed content','Database-backed enquiry management','Manage selected website content'], login: 'Admin login', admin: 'Yes', database: 'Yes' },
  // price: null shows "Starting from ₹XX,XXX". Set a number when decided.
  { name: 'Custom Website', price: 29999, type: 'starting', pages: null, summary: 'Websites and web applications tailored to your requirements.',
    features: ['Scope set by your requirements','Custom workflows and integrations'], login: 'Where required', admin: 'Where required', database: 'Where required' },
];
export const pricingNotes = [
  'Domain registration and hosting are charged separately from development. We intend to offer annual managed hosting.',
  'Custom integrations, third-party services and functionality outside the package may cost extra. Revisions are limited to the agreed scope.',
];
export const hosting = { annualPrice: '', renewal: '' }; // shown only when filled
export const formatPrice = (p: Package) => `${p.type === 'starting' ? 'Starting from ' : ''}₹${p.price?.toLocaleString('en-IN') ?? 'XX,XXX'}`;
