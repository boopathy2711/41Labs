import type { Block } from '@/types/content';
// Starting drafts. Have them reviewed before launch.
export const privacy: Block[] = [
  { title: 'What we receive', text: 'If you message us on WhatsApp or email, we receive your contact details and whatever you choose to share. This website has no forms, accounts or database.' },
  { title: 'How we use it', text: 'To reply to your enquiry and deliver agreed work. We do not sell it.' },
  { title: 'Third parties', text: 'WhatsApp, your email provider and our hosting provider (Cloudflare) process data under their own policies.' },
  { title: 'Analytics', text: 'No analytics tools are currently used. This policy will be updated if that changes.' },
  { title: 'Your choices', text: 'Contact us to ask for your information to be corrected or deleted.' },
];
const tbc = '[Business term to be finalised]';
export const terms: Block[] = [
  { title: 'Project scope', text: 'Scope, page limits and features are agreed in writing before work starts.' },
  { title: 'Payment terms', text: tbc }, { title: 'Revisions', text: `Revisions are limited to the agreed scope. ${tbc}` },
  { title: 'Additional work', text: 'Work outside the agreed scope is quoted separately.' },
  { title: 'Website ownership', text: tbc }, { title: 'Source-code handover', text: tbc }, { title: 'Domain ownership', text: tbc },
  { title: 'Hosting renewal', text: tbc }, { title: 'Third-party charges', text: 'Domain, hosting and third-party service fees are separate from development fees.' },
  { title: 'Cancellation and termination', text: tbc },
];
