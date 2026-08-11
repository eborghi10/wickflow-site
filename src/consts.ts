/**
 * Single source of truth for site copy and commercial data.
 * Figures mirror docs/PRD.md sections 5 and 8 in the product repo.
 */

/**
 * Prefix a root-relative path with the configured `base`.
 * Required because the site is served from /wickflow-site/, not /.
 * Always use this for internal links — a bare href="/pricing/" will 404.
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const SITE = {
  name: 'WickFlow',
  tagline: 'Inventory & procurement for small manufacturers',
  description:
    'WickFlow tracks raw materials, multi-level BOMs and purchase orders so a missing component never halts a production run.',
  url: 'https://eborghi10.github.io/wickflow-site'
} as const;

/**
 * hCaptcha site key belonging to Web3Forms.
 *
 * This is not a placeholder and not a mistake: on Web3Forms free plans you MUST
 * use their shared site key, because they hold the matching secret and perform
 * the siteverify call. That is also why there is no secret to configure
 * anywhere. Supplying your own key only works on a paid plan.
 * https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha
 */
const WEB3FORMS_HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

/**
 * Demo-request form configuration.
 *
 * The access key is public by design (it is visible in page source) but is read
 * from env so the repo does not ship a key tied to someone else's account. Set
 * it in .env locally and as a repository *variable* in GitHub Actions.
 *
 * Anti-bot is two-layered:
 *   1. hCaptcha — Web3Forms verifies the `h-captcha-response` token server-side
 *      once hCaptcha is selected under Security Settings in their dashboard.
 *   2. A honeypot field named `botcheck`, which Web3Forms rejects natively.
 */
export const FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
  hcaptchaSiteKey: WEB3FORMS_HCAPTCHA_SITE_KEY
} as const;

export const NAV = [
  { label: 'Features', href: '/features/' },
  { label: 'Pricing', href: '/pricing/' }
] as const;

export type Feature = {
  title: string;
  summary: string;
  points: string[];
};

export const FEATURES: Feature[] = [
  {
    title: 'Material stock tracking',
    summary:
      'Every gram, millilitre and unit accounted for, with an audit trail you can defend.',
    points: [
      'Fractional units — wax in grams, oils in millilitres, wicks as whole units',
      'Per-material low-stock thresholds with visual alerts',
      'Batch and lot numbers on intake for quality tracing',
      'Location hierarchy: Warehouse → Shelf A → Bin 3',
      'Immutable history of every quantity change, with user and reason'
    ]
  },
  {
    title: 'Multi-level bills of materials',
    summary:
      'Model what you actually make, including sub-assemblies, not just a flat parts list.',
    points: [
      'Define finished products with an exact material breakdown',
      'Nest sub-assemblies as deep as your process requires',
      '"Can we build?" calculator computes max producible quantity from stock on hand',
      'Reserve and allocate materials against planned builds'
    ]
  },
  {
    title: 'Purchase orders',
    summary:
      'Know what is on order, from whom, and when it lands — without a spreadsheet.',
    points: [
      'Supplier directory with MOQ, lead time and contact details',
      'Full lifecycle: Draft → Sent → Partially Received → Fulfilled → Closed',
      'Line items tied to specific materials, quantities and unit prices',
      'Receiving a line auto-increments inventory',
      'Clean PDF export to email straight to your supplier'
    ]
  },
  {
    title: 'Production builds',
    summary:
      'Completing a build consumes raw materials by recipe and creates finished goods.',
    points: [
      'BOM-aware depletion — no manual stock maths',
      'Finished goods tracked as stock in their own right',
      'Allocate materials up front, complete when the run is done',
      'Record sales from any channel, including manual marketplace entry'
    ]
  },
  {
    title: 'Integrations',
    summary: 'Connect the tools you already run your business on.',
    points: [
      'Shopify and WooCommerce — orders sync inbound and deplete stock via BOM',
      'Xero and QuickBooks Online — push fulfilled POs as payable bills (licensed add-on)',
      'Generic webhooks for anything else'
    ]
  },
  {
    title: 'Developer API',
    summary: 'A documented REST API, not an afterthought.',
    points: [
      'OpenAPI 3.x specification with an interactive sandbox',
      'OAuth2 with personal access tokens',
      'Generated TypeScript and Python client SDKs',
      'Per-tenant rate limits'
    ]
  }
];

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  featured?: boolean;
  cta: string;
  highlights: string[];
};

/**
 * Commercial model: hosting and support differentiate the plans. Every plan
 * includes every core feature.
 *
 * Accounting connectors (Xero, MYOB, QuickBooks Online) are the ONE exception:
 * they are licensed separately and enforced in software. Any copy here must say
 * so plainly - claiming "every feature" while gating them would be a misleading
 * claim under the NZ Fair Trading Act 1986 (see docs/PAID_ADDONS.md section 2).
 *
 * Do not reintroduce caps on users, SKUs, locations or orders. None of them are
 * enforced in the product, so advertising them would be a misleading claim
 * under the NZ Fair Trading Act 1986 (see docs/PRD.md section 10.1).
 *
 * TODO: prices below are PLACEHOLDERS and must be confirmed before launch.
 * Sanity check against docs/PRD.md section 13.3, which puts infrastructure at
 * roughly USD 60-130/month for 1-10 tenants.
 */
export const PLANS: Plan[] = [
  {
    name: 'Self-hosted',
    price: '$490',
    cadence: 'per year',
    blurb: 'Run it on your own hardware. Your data never leaves your network.',
    cta: 'Request a demo',
    highlights: [
      'Every core feature, no usage limits',
      'Unlimited users, SKUs and locations',
      'Docker Compose stack or Windows installer',
      'Twelve months of updates included',
      'You manage backups and upgrades',
      'Email support, two business days'
    ]
  },
  {
    name: 'Cloud',
    price: '$99',
    cadence: 'per month',
    blurb: 'We host, back up and update it. Nothing for you to maintain.',
    featured: true,
    cta: 'Request a demo',
    highlights: [
      'Every core feature, no usage limits',
      'Unlimited users, SKUs and locations',
      'Managed hosting with daily backups',
      'Updates applied automatically',
      'Priority support, eight hour response',
      'Two months free on annual billing'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: '',
    blurb: 'For multi-site or regulated operations.',
    cta: 'Talk to us',
    highlights: [
      'Everything in Cloud',
      'Contractual uptime SLA',
      'Dedicated customer success manager',
      'Custom integration work included',
      'Deployment in your preferred region',
      'Security review and audit support'
    ]
  }
];

export type Integration = { name: string; note: string };

/**
 * Storefront and bespoke integrations are sold as a service, quoted per project.
 *
 * Accounting connectors are different: they are licensed add-ons, enabled with a
 * licence key and disabled when the licence lapses. Keep that distinction clear
 * in any copy derived from this list.
 */
export const INTEGRATIONS: Integration[] = [
  { name: 'Shopify', note: 'Orders sync inbound and deplete raw materials via BOM.' },
  { name: 'WooCommerce', note: 'The same flow for WordPress storefronts.' },
  { name: 'Xero', note: 'Licensed add-on. Fulfilled purchase orders pushed across as payable bills.' },
  { name: 'QuickBooks Online', note: 'Licensed add-on. The same flow for QuickBooks users.' },
  { name: 'Custom webhooks', note: 'Generic HTTP hooks for anything you already run.' },
  {
    name: 'Bespoke integration',
    note: 'Your ERP, storefront or in-house system. Scoped and quoted per project.'
  }
];

export type Competitor = { name: string; entryPrice: string; note: string };

export const COMPETITORS: Competitor[] = [
  {
    name: 'Craftybase',
    entryPrice: '$20/mo',
    note: 'Usage-based. Little manufacturing depth — no multi-level BOM or PO lifecycle.'
  },
  {
    name: 'MRPeasy',
    entryPrice: '$49/user/mo',
    note: 'Per-user pricing gets expensive fast for a small team.'
  },
  {
    name: 'Katana MRP',
    entryPrice: '$299/mo',
    note: 'Comparable features at five times the entry price.'
  },
  {
    name: 'Cin7',
    entryPrice: '$349/mo',
    note: 'Built for retail distribution rather than SMB manufacturing.'
  },
  {
    name: 'Odoo',
    entryPrice: '$23/user/mo',
    note: 'Generic ERP. Manufacturing is one app among many.'
  }
];
