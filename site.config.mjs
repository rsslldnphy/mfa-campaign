// Single source of truth for campaign-wide values.
// The domain lives here and nowhere else: astro.config.mjs, the CNAME file
// and every absolute URL are derived from it.

const domain = 'mfpay.org';

// Until the domain's DNS points at GitHub Pages, the site is served from a
// folder on github.io. Flip this to true once the custom domain is live: the
// site then builds for the domain root and writes the CNAME file.
const customDomainLive = false;
const origin = customDomainLive ? `https://${domain}` : 'https://rsslldnphy.github.io';
const base = customDomainLive ? '' : '/mfa-campaign';

export const site = {
  // Always "MF-Pay": hyphen, capital P. Only the domain is written differently.
  name: 'MF-Pay',
  domain,
  customDomainLive,
  // Where the site is actually served from right now.
  origin,
  base,
  url: `${origin}${base}`,
  tagline: 'MFA, not MF-Pay',
  // The strapline is two sentences. The first is the headline; the second
  // carries the precise complaint (enforcing MFA, not MFA itself), so show
  // them together wherever there's room.
  strapline: 'Small businesses need security too.',
  straplineDetail: "You shouldn't need an enterprise budget to enforce MFA.",
  demand:
    'If your product has more than one seat, let admins enforce MFA for everyone, on every plan.',
  description:
    "Plenty of SaaS vendors let anyone switch MFA on, then charge twice the price or more before an admin can enforce it for the whole team. We're asking them to stop.",

  // TODO: replace with the real signing form. Signatures are verified by work
  // email and added to data/signatories.yaml by hand. Do not build self-serve signing.
  signFormUrl: 'https://example.com/TODO-SIGN-FORM',

  repoUrl: 'https://github.com/rsslldnphy/mfa-campaign',

  // TODO: confirm this mailbox exists before launch.
  correctionsEmail: `corrections@${domain}`,
};

// Internal link helper: path('/pricing/') gives '/mfa-campaign/pricing/' on
// github.io and '/pricing/' on the custom domain.
export const path = (p = '/') => `${base}${p}`;

export default site;
