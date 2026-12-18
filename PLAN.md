# MF-Pay: campaign plan

> **MFA, not MF-Pay.** Small businesses need security too. You shouldn't need an enterprise budget to require MFA.

Site: [mfpay.org](https://mfpay.org). Sister campaign in spirit to [sso.tax](https://sso.tax), with a narrower and more basic ask.

## 1. The demand

> **If your product has more than one seat, admins can require MFA for everyone, on every plan.**

### What we are (and aren't) complaining about

Most SaaS vendors let any individual user switch on MFA for their own account, on any plan. Good. That is not the complaint.

The complaint is that many of the same vendors only let an **admin require** MFA for the whole organisation on an expensive enterprise tier or a paid add-on. A small team can ask everyone nicely to turn it on, but can't make it stick, can't stop someone turning it off again, and can't stop the new starter skipping it.

So every piece of copy has to say **enforcement**, **requiring** or **the admin toggle**. Never "charging for MFA". Vendors will reply "we don't charge for MFA", and they'll be right, and it will be beside the point. The copy must never give them that out.

### Why a single demand

- **Cheap for vendors to ship.** They've already built MFA and they've already built the enforcement toggle. It exists; it's just behind a plan check. This is a pricing decision, not an engineering project.
- **Impossible to argue against.** Nobody will stand up and say "small companies should be less able to protect their accounts". SSO has real costs and real arguments (support burden, integration work). A checkbox that says "everyone must use the MFA we already built" does not.
- **Easy to verify.** Either the setting is in the admin console on the cheapest multi-seat plan or it isn't, and the vendor's own documentation says which. No scoring rubric, no judgement calls, no "partially compliant".

One demand also means one sentence a CEO can sign, one line a journalist can quote, and one thing a vendor has to do to get off the list.

### What's next (not demands)

These are the next rungs of the same ladder. We'll say they matter; we won't campaign on them yet, and no vendor is listed for lacking them.

1. **Admin visibility**: admins can see who has MFA switched on and who hasn't, on every plan.
2. **Audit logs**: basic sign-in and admin-action logs on every plan.
3. **SSO**: the original ask of sso.tax. Still right, still mostly unmet.

## 2. Why now

- **AI has made phishing and credential theft cheaper and more convincing.** Fluent, personalised lures used to take effort; now they take a prompt. The NCSC's assessment, [The near-term impact of AI on the cyber threat](https://www.ncsc.gov.uk/report/impact-of-ai-on-cyber-threat) (January 2024), says generative AI can already produce convincing lures without the mistakes that used to give phishing away. ("Cheaper" is our inference; "more convincing" is theirs.)
- **A government-backed baseline now requires it while vendors charge for the switch.** UK Cyber Essentials ([Requirements for IT Infrastructure v3.3](https://www.ncsc.gov.uk/files/cyber-essentials-requirements-for-it-infrastructure-v3-3.pdf), April 2026, with the "Danzell" question set) says authentication to cloud services must always use MFA where it's available. IASME, which runs the scheme, [spells out the consequence](https://iasme.co.uk/articles/upcoming-changes-to-the-cyber-essentials-scheme-april-2026-update/): organisations that don't implement MFA for cloud services, "whether it is free, included, or a paid option", automatically fail. A small company chasing the UK's entry-level security certificate has to get everyone onto MFA, and the switch that would let an admin make sure of it is on the enterprise plan.
  - Get the details right in press material: the auto-fail and "paid option" wording is IASME's, not the NCSC's. It applies to assessment accounts created from late April 2026 (IASME's two notices say "after April 27" and "after April 26"), not to everyone from one date. It's a certification scheme, not law.
- **Honest caveat: MFA is a floor, not a fix.** Session-token theft and adversary-in-the-middle phishing bypass ordinary MFA; [Microsoft documented a large campaign doing exactly that](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/) in 2022. Phishing-resistant methods (passkeys, security keys) are better. We say so on the site. The point is that small teams are being priced out of even the floor.

## 3. Prior art

- **[sso.tax](https://sso.tax)**, the SSO Wall of Shame: "a list of vendors that treat single sign-on as a luxury feature, not a core security requirement". The model for this campaign: a public list, the vendor's own pricing as evidence, contributions by pull request.
- **[CISA Secure by Design pledge](https://www.cisa.gov/securebydesign/pledge)** and CISA's wider Secure by Design guidance, which says security features such as MFA, logging and SSO should be available at no extra cost. Voluntary and unenforced. The pledge's own MFA goal is about increasing MFA use, not about admin enforcement on every plan, so cite "CISA's Secure by Design guidance", not "the pledge", for the no-extra-cost principle. **Not yet checked against the live pages:** cisa.gov blocked automated reading, so confirm the exact wording in a browser before quoting it.
- **[The Zatik SaaS Safety Bar](https://www.zatik.io/post/saas-safety-bar)** (Zatik Security, July 2024), a minimum bar for SaaS products. One of its criteria: "Provide an admin mechanism requiring that all users of a team/tenant/product have Two Factor Authentication enabled", available "regardless of free vs paid tier". The closest existing statement of our demand.
- **authentik's ["How small companies get taxed out of security and why the whole industry suffers"](https://goauthentik.io/blog/2023-10-18-taxed-out-of-security/)** (Jens Langhammer, October 2023): "there seems to be broad acceptance that the SSO tax is unfair [...] but there hasn't been much change from software vendors." The movement won the argument and changed little. It also names the MFA tax directly. The lesson we take from it: being right isn't enough. Ask for something small enough to ship in a sprint, and keep score in public.

What's different here: one demand instead of a scorecard, a compliance deadline that makes it concrete, a wall of fame as well as a wall of shame, and a public record of who moved.

## 4. Launch plan

| When | What |
| --- | --- |
| Now to early January | Verify 30 to 40 vendors against their own docs. Write the manifesto. Ship the site. |
| Quiet phase | Gather 20+ founding signatories (CEOs, CTOs, CISOs) before going public. Signatures verified by work email, added by hand. |
| Quiet phase | Recruit two or three wall-of-fame vendors to endorse the demand publicly. |
| One week before launch | Email every wall-of-shame vendor with their entry and its sources, and offer a right of reply. Correct anything that's wrong; publish replies. |
| Launch, midweek, mid-to-late January | Hacker News, LinkedIn, r/sysadmin, security newsletters, and UK trade press on the Cyber Essentials angle. |
| Afterwards | Keep a public changelog of vendors who change. Moving a vendor to "They moved" is the win condition, so make it loud. |

Notes:

- **Right of reply is non-negotiable.** It protects us from errors and it's fair. A vendor who ships the toggle in that week goes straight to "They moved".
- **Launch midweek** (Tuesday to Thursday) to catch the working audience who feel this problem.
- **Two story angles**: "the SSO tax's little sibling" for the security and developer crowd; "government baseline requires what vendors paywall" for UK trade press.

## 5. Open decisions

These need a human.

1. **Whose name is on it?** A personal name or a company's. A person is more credible as a protest; a company adds weight and legal cover, and also a commercial motive people may question.
2. **Signing mechanism.** The site links to an external form (URL held in config, currently a placeholder). Signatures are verified by work email and added to `data/signatories.yaml` manually. Which form tool, who verifies, and how quickly?
3. **Corrections process.** Who handles vendor corrections, how fast do we commit to responding, and what's the standard for changing an entry? Proposed: vendor's own docs or a dated written statement from the vendor; response within two working days; every change in the public changelog.
4. **mfa.tax.** Currently registered and parked, not listed for sale. Keep trying for it as a redirect, or let it go?
5. **The founder's-story figures.** 47 users, roughly 2.25 times the price, about $2,800 a year more. These are estimates from list prices ($3.99 per user per month on the older Teams plan, $8.99 on Business) and must be confirmed against a real invoice before launch. They live in `content/founder-story.yaml`, each marked `TODO: CONFIRM AGAINST INVOICE`.
6. **Author and employer.** The founder's story currently has placeholders for both. Decide whether to name them (ties in with decision 1).
7. **Where's the line on free plans?** If a vendor's free tier has multiple seats but enforcement starts on the cheapest paid plan, is that fame, shame or neither? Current rule: neither. They aren't listed until a human decides.
