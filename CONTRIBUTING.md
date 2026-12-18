# Contributing to MF-Pay

Thanks for helping. The lists are only useful if they're right, so the bar for evidence is high and the rules are short.

## What we're tracking

One thing: **can an admin require MFA for everyone in the organisation, and on which plans?**

Not whether the product supports MFA. Nearly every vendor lets individual users switch it on. We care about the admin setting that makes it compulsory for users who sign in with a password.

| Status | Meaning |
| --- | --- |
| `shame` | Admins can only require MFA on a pricier plan or a paid add-on, or the only way to enforce it is SSO on a pricier plan. |
| `fame` | Admins can require MFA (or it's mandatory for everyone) on every plan with more than one seat, including the cheapest. |
| `moved` | The vendor used to paywall enforcement and has dropped the paywall. |

**Social-login-only products don't belong on the wall of shame.** If the only way into a product is through an external login such as Google or Microsoft, the team's MFA is enforced there and the demand is met. A vendor is `shame` only if users can choose to sign in with a password and there's no way, on the cheaper plan, for an admin to enforce MFA or to switch password sign-in off. Say what you found about sign-in in `notes`.

If a vendor doesn't fit cleanly, open an issue instead of a pull request and we'll talk it through. Vendors whose free multi-seat plan lacks enforcement but whose cheapest paid plan has it are currently **not listed** on either wall.

## The evidence standard

1. **The vendor's own words.** Every entry needs a `source_url` pointing to the vendor's own documentation, help centre, pricing page or official changelog. Blog posts, forum threads, review sites, social media and screenshots don't count, however convincing.
2. **The page must say it.** For a `shame` entry, the source has to state the restriction: which plan or add-on enforcement needs. "I couldn't find the setting" isn't evidence. For a `fame` entry, the source has to document the admin setting and either name every plan or state no plan restriction at all; where it's the latter, say so in `notes`. If the vendor's pages contradict each other, the entry stays unverified.
3. **Current public plans.** Compare plans a new customer can buy today, at list price. Not legacy plans, promotions or negotiated deals.
4. **Dated.** `date_checked` is the day you read the source. Pricing changes often; an old date is a prompt to re-check.
5. **Neutral.** Notes describe what the docs say. No motives, no adjectives. The numbers do the work.
6. **When in doubt, leave it out.**

## Adding or correcting a vendor

Edit `data/vendors.yaml` and open a pull request. The template will ask for the source link and the sentence that supports the claim.

```yaml
- name: Example Co
  url: https://example.com
  status: shame                 # shame | fame | moved
  cheapest_team_plan: Team
  cheapest_team_plan_price: "$5 per user per month, billed annually"
  plan_required_to_enforce_mfa: Enterprise
  plan_required_to_enforce_mfa_price: "$20 per user per month, billed annually"
  price_multiple: 4             # number, or null if the price isn't published
  source_url: https://example.com/docs/require-mfa
  pricing_url: https://example.com/pricing   # optional
  date_checked: "2026-12-18"
  notes: "Individual users can turn on MFA on any plan. Requiring it for all members is an Enterprise feature."
  verified: false
```

Field notes:

- **`cheapest_team_plan`**: the cheapest plan on public sale that allows more than one user. If there's a free multi-seat plan, say so in `notes`, and use the cheapest *paid* multi-seat plan for the price comparison (a multiple of a free plan is meaningless).
- **`plan_required_to_enforce_mfa`**: the cheapest plan or add-on that lets an admin require MFA for everyone.
- **Prices**: write them as the vendor does, with currency and billing basis. Use the same basis on both sides (annual billing where both are published).
- **`price_multiple`**: the price of the plan needed to enforce, divided by the price of the cheapest paid team plan, per user, rounded to one decimal place.
  - For an add-on: (base plan + add-on) ÷ base plan.
  - For flat-priced plans: say in `notes` what team size you assumed.
  - If the vendor doesn't publish the price: `null`. Don't estimate.
- **`verified`**: leave it `false`. A maintainer reads the source and sets it to `true`. Only verified entries appear on the site.
- **`notes`**: include scope where it matters (members or guests, whether SSO users are exempt).

For a `moved` entry, link to the vendor's own announcement or changelog showing the change, and give the date in `notes`.

Run `npm run build` before you push. It checks the file and fails on a malformed entry.

## Requesting a correction

If an entry is wrong or out of date, open an issue or a pull request with a link to the vendor documentation that shows it. Vendors are welcome to do this themselves. If you work for the vendor, say so.

We'd rather be right than loud: confirmed errors get fixed promptly, and the fix stays visible in the repository history.

## Vendors: getting off the wall of shame

Ship the toggle on every plan, update your docs, and tell us. We verify and move you to "They moved".

## Signatories

Please don't open pull requests against `data/signatories.yaml`. Signatures are verified by work email and added by a maintainer. Use the Sign button on the site.

## Everything else

Fixes to copy, accessibility and code are welcome. Keep dependencies few, keep the site static, and keep British spelling. Don't add vendor logos. The campaign's name is always written "MF-Pay".
