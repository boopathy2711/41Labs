import type { Service } from '@/types/content';
// Array order = display order.
export const services: Service[] = [
  { id: 'websites', name: 'Business Websites', icon: 'site',
    description: 'Professional, responsive websites that establish and strengthen your digital presence. Suited to shops, local businesses, service providers, consultants, startups and companies.',
    benefits: ['Looks right on every screen','Easy for customers to reach you'],
    features: ['Business information pages','Service and product showcases','Contact information','WhatsApp integration','Enquiry forms','Google Maps','Basic SEO'],
    message: 'Hi 41Labs, I would like to discuss a business website.' },
  { id: 'apps', name: 'Custom Web Applications', icon: 'app',
    description: 'Applications built around your business processes. Features depend on the agreed project scope.',
    benefits: ['Fits your workflow','Keeps business data organised'],
    features: ['User registration and login','Admin dashboards','Database-backed applications','Business management systems','Custom workflows','API integrations','Reporting and data management'],
    message: 'Hi 41Labs, I would like to discuss a custom web application.' },
  { id: 'redesign', name: 'Website Redesign', icon: 'redesign',
    description: 'Turn an outdated website into a modern, responsive and user-friendly experience.',
    benefits: ['Clearer navigation','Better on mobile'],
    features: ['Visual redesign','Responsive improvements','Navigation improvements','Performance improvements','Content structure','SEO fundamentals'],
    message: 'Hi 41Labs, I would like to redesign my existing website.' },
];
