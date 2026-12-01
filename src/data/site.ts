// Single source of truth for CFO-911 content.
// Facts come from the client's Basecamp answers, the live site (www.cfo-911.com)
// and the approved UX Blueprint. Copy rules: "interim", never "fractional";
// never "book", "schedule" or "appointment"; no emergency or triage wording.

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix an internal path with the deploy base (GitHub Pages lives under /repo/). */
export const u = (path: string) => (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:') ? path : BASE + path);

export const company = {
  name: 'CFO-911',
  tagline: 'Senior management consulting and financial advisory expertise',
  slogan: 'We eat what we cook.',
  sloganMeaning: 'Our executives take the seat and do the work themselves.',
  phone: '(305) 852-5865',
  phoneHref: 'tel:+13058525865',
  email: 'info@cfo-911.com',
  address: ['819 S. Ruby Drive', 'Key Largo, FL 33037'],
  founded: 2002,
  linkedinCompany: 'https://www.linkedin.com/company/53461096/',
  linkedinCharles: 'https://www.linkedin.com/in/charles-dargan-34436614/',
  calendly: 'https://calendly.com/cdargan-cfo-911',
  sfbj: {
    quote: 'The most effective ones are operational CFOs.',
    who: 'Charles Dargan',
    where: 'South Florida Business Journal',
    date: 'July 3, 2023',
    // Add the article URL from the project files when available.
    url: '' as string,
  },
};

export type Link = { label: string; href: string; note?: string };

export const managementConsulting: Link[] = [
  { label: 'Interim CEO', href: '/services/interim-ceo/', note: 'Leadership through a transition or turnaround' },
  { label: 'Interim CFO', href: '/services/interim-cfo/', note: 'Reporting, cash, lenders and the audit' },
  { label: 'Interim COO', href: '/services/interim-coo/', note: 'Operations that keep pace with growth' },
  { label: 'Controller function', href: '/services/controller/', note: 'Clean books and a reliable monthly close' },
  { label: 'Treasury function', href: '/services/treasury/', note: 'Cash forecasting and banking relationships' },
  { label: 'Public Company Services', href: '/services/public-company-services/', note: 'SEC reporting and board readiness' },
];

export const financialAdvisory: Link[] = [
  { label: 'Access to Capital', href: '/services/access-to-capital/', note: 'Debt and equity, prepared and placed' },
  { label: 'M&A Advisory', href: '/services/mergers-acquisitions/', note: 'Buy side and sell side, start to close' },
  { label: 'Strategic Financial Planning', href: '/services/strategic-financial-planning/', note: 'Budgets, models and a plan the board trusts' },
  { label: 'Profit Improvement', href: '/services/profit-improvement/', note: 'Margins, pricing and cost structure' },
];

export const situations = [
  { label: 'Your CFO has left', href: '/situations/cfo-has-left/', role: 'An interim CFO', takes: 'Reporting, cash, lenders and the next audit' },
  { label: 'You are raising capital', href: '/situations/raising-capital/', role: 'A CFO with capital markets experience', takes: 'The model, the data room and the investor conversations' },
  { label: 'You are preparing for a sale', href: '/situations/preparing-for-sale/', role: 'A CFO and M&A advisor', takes: 'Clean numbers, diligence and the deal process' },
  { label: 'Cash is getting tight', href: '/situations/cash-flow-pressure/', role: 'An interim CFO and treasury lead', takes: 'A 13-week cash forecast, lenders and cost decisions' },
  { label: 'You have outgrown your finance team', href: '/situations/outgrown-finance-team/', role: 'A controller and CFO', takes: 'Systems, the monthly close and the hiring plan' },
];

export const about: Link[] = [
  { label: 'How We Work', href: '/how-we-work/', note: 'A clear beginning and end' },
  { label: 'Our CFOs', href: '/our-cfos/', note: 'The senior people behind the work' },
  { label: 'History', href: '/history/', note: 'Founded in 2002' },
  { label: 'Our Network', href: '/network/', note: 'Funders and partners we work with' },
  { label: 'Press Releases', href: '/press-releases/', note: 'News from CFO-911' },
  { label: 'Join Our Network', href: '/join-our-network/', note: 'For senior executives' },
];

export const mainNav = [
  { label: 'Services', href: '/services/', mega: 'services' as const },
  { label: 'Are We For You?', href: '/are-we-for-you/' },
  { label: 'About', href: '/how-we-work/', mega: 'about' as const },
  { label: 'Insights', href: '/insights/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export type Person = { name: string; role: string; initials: string; photo?: string; homepage: boolean; calendly?: string; linkedin?: string };

// Roles as written on www.cfo-911.com/our-cfos.
export const team: Person[] = [
  { name: 'Charles K. Dargan II', role: 'Founder & Principal', initials: 'CD', homepage: true, calendly: company.calendly, linkedin: company.linkedinCharles },
  { name: 'Reid J. D. Dabney', role: 'Managing Director', initials: 'RD', homepage: true },
  { name: 'Henry D. Ritter', role: 'Consultant', initials: 'HR', homepage: true },
  { name: 'Tony LaPine', role: 'Strategic Partner, M&A', initials: 'TL', homepage: true },
  { name: 'Alex J. Sevilla', role: 'Consultant', initials: 'AS', homepage: true },
  { name: 'Adam Michelin', role: 'Consultant', initials: 'AM', homepage: false },
  { name: 'Jennifer Oki', role: 'Consultant', initials: 'JO', homepage: false },
  { name: 'Lisa Michelle', role: 'Consultant', initials: 'LM', homepage: false },
];

/** Every sitemap page that does not have its own hand-built file yet. */
export const sitemapPages: { slug: string; title: string; lead: string; group: string }[] = [
  { slug: 'services', title: 'Management consulting and financial advisory, under one roof', lead: 'Senior executives who step in, take the seat and do the work.', group: 'Services' },
  { slug: 'services/management-consulting', title: 'Management consulting', lead: 'Interim CEO, CFO and COO leadership, plus the controller and treasury functions we manage for you.', group: 'Services' },
  { slug: 'services/financial-advisory', title: 'Financial advisory', lead: 'Capital, transactions and planning, led by people who have done it from the CFO seat.', group: 'Services' },
  ...managementConsulting.map((l) => ({ slug: l.href.slice(1, -1), title: l.label, lead: l.note ?? '', group: 'Management Consulting' })),
  ...financialAdvisory.map((l) => ({ slug: l.href.slice(1, -1), title: l.label, lead: l.note ?? '', group: 'Financial Advisory' })),
  ...situations.map((s) => ({ slug: s.href.slice(1, -1), title: s.label, lead: `${s.role} steps in. ${s.takes}.`, group: 'Situations' })),
  { slug: 'are-we-for-you', title: 'Are we for you?', lead: 'Middle market private and small cap public companies at a turning point.', group: 'Are We For You?' },
  ...about.map((l) => ({ slug: l.href.slice(1, -1), title: l.label, lead: l.note ?? '', group: 'About' })),
  { slug: 'insights', title: 'Insights', lead: 'Notes on leadership, capital and finance from the CFO seat.', group: 'Insights' },
  { slug: 'contact-us', title: 'Have questions? Contact us', lead: 'Email is the quickest way to reach us. Or give us a call.', group: 'Contact' },
  { slug: 'privacy-policy', title: 'Privacy Policy', lead: 'How CFO-911 handles the information you send us.', group: 'Legal' },
  { slug: 'terms', title: 'Terms of Use', lead: 'The terms that apply to this website.', group: 'Legal' },
];
