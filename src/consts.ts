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
  url: 'https://eborghi10.github.io/wickflow-site',
  appUrl: 'https://app.wickflow.app',
  contactEmail: 'hello@wickflow.app'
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
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Request a demo', href: '/contact/' }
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
      'Xero and QuickBooks Online — push fulfilled POs as payable bills',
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

export type Tier = {
  name: string;
  monthly: number | null;
  annualMonthly: number | null;
  blurb: string;
  featured?: boolean;
  cta: string;
  highlights: string[];
};

/** Annual billing is two months free, i.e. monthly * 10 / 12, rounded. */
export const TIERS: Tier[] = [
  {
    name: 'Free',
    monthly: 0,
    annualMonthly: 0,
    blurb: 'For a solo maker getting organised.',
    cta: 'Request access',
    highlights: [
      '2 users',
      '50 SKUs',
      '1 location',
      '25 sales orders / month',
      '2 BOM levels',
      'Community support'
    ]
  },
  {
    name: 'Starter',
    monthly: 59,
    annualMonthly: 49,
    blurb: 'For a small workshop with a real production process.',
    cta: 'Request a demo',
    highlights: [
      '3 users, then $15/user/mo',
      '500 SKUs',
      'Unlimited BOM levels',
      '200 sales orders / month',
      'Rate-limited REST API',
      'Knowledge base support'
    ]
  },
  {
    name: 'Professional',
    monthly: 99,
    annualMonthly: 82,
    blurb: 'For a growing team that needs integrations.',
    featured: true,
    cta: 'Request a demo',
    highlights: [
      '10 users, then $12/user/mo',
      '5,000 SKUs',
      '3 locations',
      '2,000 sales orders / month',
      'Full REST API',
      'Email support, 48h SLA'
    ]
  },
  {
    name: 'Business',
    monthly: 179,
    annualMonthly: 149,
    blurb: 'For multi-site operations at volume.',
    cta: 'Request a demo',
    highlights: [
      '25 users, then $10/user/mo',
      'Unlimited SKUs',
      '10 locations',
      '10,000 sales orders / month',
      'REST API + webhooks',
      'Priority support, 8h SLA'
    ]
  },
  {
    name: 'Enterprise',
    monthly: null,
    annualMonthly: null,
    blurb: 'For factories with bespoke requirements.',
    cta: 'Talk to us',
    highlights: [
      'Unlimited users and SKUs',
      'Unlimited locations and orders',
      'Full API with an uptime SLA',
      'Dedicated customer success manager',
      'Negotiated per-user pricing'
    ]
  }
];

export type AddOn = { name: string; price: number; minimumTier: string };

export const ADD_ONS: AddOn[] = [
  { name: 'Shopify connector', price: 39, minimumTier: 'Professional' },
  { name: 'WooCommerce connector', price: 39, minimumTier: 'Professional' },
  { name: 'Xero accounting sync', price: 29, minimumTier: 'Professional' },
  { name: 'QuickBooks Online sync', price: 29, minimumTier: 'Professional' },
  { name: 'Advanced reporting & analytics', price: 49, minimumTier: 'Starter' },
  { name: 'Traceability & compliance', price: 59, minimumTier: 'Professional' },
  { name: 'Multi-location warehouse management', price: 49, minimumTier: 'Business' },
  { name: 'Custom webhook integrations', price: 19, minimumTier: 'Professional' }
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
