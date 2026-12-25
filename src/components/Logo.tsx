import { site } from '@/content/site';
// Replace this SVG with your final logo.
export const Logo = () => (
  <span className="flex items-center gap-2 font-display text-xl font-extrabold">
    <svg viewBox="0 0 36 36" className="size-9" aria-hidden>
      <rect width="36" height="36" rx="9" fill="#1F8A50" />
      <path d="M11 12l-6 6 6 6M25 12l6 6-6 6M21 9l-6 18" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>{site.logoText}
  </span>
);
