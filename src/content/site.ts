// Edit business details here. Every page reads from this file.
export const site = {
  name: '41Labs', logoText: '41Labs', domain: 'https://41labs.in',
  tagline: 'You choose the best',
  headline: 'Modern Website Development',
  description: 'We design and develop modern websites and custom digital solutions that help businesses establish, connect and grow in an increasingly digital world.',
  badge: 'Websites and custom web applications',
  whatsapp: '919514842978', // country code + number, digits only
  email: '41labs@gmail.com', // replace with your business email
  responseTime: '24 hours',
  social: [] as { label: string; url: string }[], // { label: 'Instagram', url: 'https://…' }
  copyright: '© 2026 41Labs. All rights reserved.',
  message: 'Hi 41Labs, I am interested in developing a website for my business. I would like to discuss my requirements.',
  cta: { primary: 'Let’s Build Your Website', secondary: 'Explore Our Services', title: 'Have an idea? Let’s bring it online.', button: 'Talk to 41Labs' },
};
export const nav = [['Services','/services/'],['Pricing','/pricing/'],['About','/about/'],['Contact','/contact/']] as const;
