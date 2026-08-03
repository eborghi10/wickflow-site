# WickFlow marketing website

Static marketing site built with [Astro](https://astro.build). Ships ~1 KB of
JavaScript: a pricing toggle and the demo-form submit handler.

## Hosting

Deployed to **`https://eborghi10.github.io/wickflow-site/`** — free, no domain
purchase required. GitHub Pages itself never costs money; a custom domain only costs
whatever a registrar charges (~$10–15/yr for `.app`), which is why we are not using
one.

Because the site is served from a subpath, `base: '/wickflow-site'` is set in
`astro.config.mjs`. **Every internal link must go through the `url()` helper in
`src/consts.ts`.** A bare `href="/pricing/"` works in `astro dev` but 404s in
production.

```astro
---
import { url } from '../consts';
---
<a href={url('/pricing/')}>Pricing</a>
```

Moving to a custom domain later: set `site` to the domain, remove `base`, add a
`public/CNAME` file containing the bare domain. The `url()` helper keeps working
unchanged. Note that a `CNAME` file in `public/` is a *command* to GitHub Pages, not
inert config — if it names a domain you do not control, Pages serves the site there
instead of at the github.io URL and the site becomes unreachable.

### Enabling Pages

Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
`.github/workflows/deploy.yml` handles the rest on push to `main`.

## Local development

```bash
npm install       # commit package-lock.json — the workflow uses `npm ci`
cp .env.example .env
npm run dev       # http://localhost:4321/wickflow-site/
npm run build     # outputs to dist/
npm run preview
```

## Demo request form

`/contact/` posts to [Web3Forms](https://web3forms.com), a hosted form backend.
GitHub Pages serves static files only, so there is no server of ours to receive a
POST.

Anti-bot is two layers:

| Layer | Mechanism | Notes |
| --- | --- | --- |
| Honeypot | Hidden `botcheck` checkbox | Rejected natively by Web3Forms. Catches naive bots. |
| CAPTCHA | hCaptcha | Free tier. Web3Forms supports reCAPTCHA and Cloudflare Turnstile only on paid plans. |

**Do not create your own hCaptcha account.** On Web3Forms free plans you must use
*their* shared site key — hardcoded as `WEB3FORMS_HCAPTCHA_SITE_KEY` in
`src/consts.ts` — because they hold the matching secret and run the `siteverify`
call. That is why no secret is configured anywhere. Supplying your own key pair only
works on a paid plan.
[Docs](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha)

Verification is activated by selecting **hCaptcha** under Security Settings in the
Web3Forms dashboard. Until that is set, the widget renders but the token is never
checked.

Set the access key as a repository **variable** — not a secret; it is public by
design and appears in page source. Settings → Secrets and variables → Actions →
Variables:

- `PUBLIC_WEB3FORMS_KEY`

If `PUBLIC_WEB3FORMS_KEY` is unset the build still succeeds and `/contact/` renders a
mailto fallback instead of a broken form.

The form works without JavaScript: it POSTs natively and Web3Forms redirects to
`/thanks/`. With JS it submits via `fetch` and reports status inline.

## Structure

| Path | Purpose |
| --- | --- |
| `src/consts.ts` | All copy, pricing tiers, add-ons, competitors, plus the `url()` helper. Edit here first. |
| `src/pages/` | `index`, `features`, `pricing`, `contact`, `thanks`, `404`. |
| `src/components/` | `Header`, `Footer`, `CTA`, `FeatureGrid`, `PricingTable`. |
| `src/layouts/BaseLayout.astro` | HTML shell, meta tags, Open Graph. |
| `src/styles/global.css` | Design tokens and shared utility classes. |
| `public/` | Copied verbatim to the site root. |

Pricing figures mirror `docs/PRD.md` §8 in the product repo. Keep them in sync.

## Gap list

Not built on this site yet:

- [ ] Legal pages exist at `/privacy/` and `/terms/` but are **unreviewed drafts** and
      contain `[BRACKETED]` placeholders (entity name, registered address, contact email,
      currency, liability cap, governing law). A visible "pending legal review" banner is
      rendered by `LegalLayout`; pass `draft={false}` to remove it once a lawyer has
      signed off. PRD section 10.6 has this as an action item.
- [ ] Product screenshots — every feature card is text only
- [ ] Blog and case studies (PRD §5.2.7)
- [ ] Analytics
- [ ] Open Graph share image — `og:image` is absent, so link previews are bare
- [ ] Self-serve signup — all pricing CTAs route to the demo form because
      `app.wickflow.app` does not exist

Product-side gaps live in the product repo, not here: `docs/PRD.md` §11 (open
questions), §10.6 (legal action items), §12 (MVP success criteria). There is no single
consolidated feature-gap document.

## Attribution

WickFlow is built on [InvenTree](https://inventree.org), which is MIT licensed. The
MIT notice must ship with any distributed build of the product, and the site must not
imply endorsement by the InvenTree project. See the footer.
