# MF-Pay

**MFA, not MF-Pay.** Small businesses need security too. You shouldn't need an enterprise budget to require MFA.

This is the source for [mfpay.org](https://mfpay.org), a campaign site with one demand for SaaS vendors:

> If your product has more than one seat, admins can require MFA for everyone, on every plan.

Most vendors let any user switch MFA on for themselves. Many only let an admin **require** it for the whole organisation on an enterprise tier or a paid add-on. The complaint is about paywalling enforcement, not MFA itself. The site keeps three lists, each entry sourced to the vendor's own documentation:

- **Wall of shame**: enforcement is behind a pricier plan or add-on.
- **Wall of fame**: admins can require MFA on every plan.
- **They moved**: vendors who dropped the paywall.

It's a sister campaign, in spirit, to [sso.tax](https://sso.tax). The campaign plan is in [PLAN.md](PLAN.md).

## Running it

You need Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

The site is then at `http://localhost:4321`. To produce the static site in `dist/`:

```bash
npm run build
```

The build validates the data files and fails on a malformed entry, so a successful build is the test.

## Where things live

| Path | What it is |
| --- | --- |
| `site.config.mjs` | Campaign-wide values: name, **domain**, tagline, demand, sign-form URL, repo URL. The domain is set here and nowhere else. |
| `data/vendors.yaml` | Every vendor entry. Only entries with `verified: true` are rendered. |
| `data/signatories.yaml` | Signatories, added by hand after verification by work email. |
| `content/founder-story.yaml` | Figures and placeholders for "Why I started this". Unverified until checked against an invoice. |
| `src/pages/index.astro` | The home page. |
| `src/pages/pricing.astro` | The parody pricing page. |
| `src/pages/[cname].ts` | Writes the GitHub Pages `CNAME` file from the configured domain, once `customDomainLive` is on. |
| `src/lib/data.ts` | Loads, validates and sorts the data. |
| `scripts/social-card.mjs` | Regenerates `public/social-card.png`. Needs Playwright; see the comment at the top of the file. |

Stack: [Astro](https://astro.build), static output, no client-side framework and no client-side JavaScript. Three dependencies: `astro`, `js-yaml` and the Anton typeface.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. One-off setup:

1. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Later, for the custom domain: point its DNS at GitHub Pages and set the custom domain in the same settings page.

Until the custom domain is set up, the site is served from `https://rsslldnphy.github.io/mfa-campaign/`, and `site.config.mjs` builds it for that folder.

When the domain's DNS points at GitHub Pages, set `customDomainLive` to `true` in `site.config.mjs`. The site then builds for the domain root, writes the `CNAME` file, and every absolute URL uses the domain. To change the domain itself, edit `domain` in the same file.

## Before launch

Things still marked as placeholders:

- `signFormUrl` in `site.config.mjs` (the Sign button).
- `correctionsEmail` in `site.config.mjs` (confirm the mailbox exists).
- Author, role and employer in `content/founder-story.yaml`, and every figure there marked `TODO: CONFIRM AGAINST INVOICE`.

## Contributing

Additions and corrections are welcome by pull request. Read [CONTRIBUTING.md](CONTRIBUTING.md) first: every claim about a vendor has to link to that vendor's own documentation.

## Signing

There's no self-serve signing. The Sign button links to a form; signatures are verified by work email and added to `data/signatories.yaml` by a maintainer.

## Names and logos

Vendors are identified by name, in text, to describe their products. No logos. This project isn't affiliated with any vendor listed, or with sso.tax.
