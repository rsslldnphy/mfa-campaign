// Loads and validates the YAML data files at build time.
// A bad entry fails the build rather than quietly publishing something wrong.
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';

export type Status = 'shame' | 'fame' | 'moved';

export interface Vendor {
  name: string;
  url: string;
  status: Status;
  cheapest_team_plan: string | null;
  cheapest_team_plan_price: string | null;
  plan_required_to_enforce_mfa: string | null;
  plan_required_to_enforce_mfa_price: string | null;
  price_multiple: number | null;
  source_url: string;
  pricing_url?: string | null;
  date_checked: string;
  notes?: string | null;
  verified: boolean;
}

export interface Signatory {
  name: string;
  role: string;
  organisation: string;
  date: string;
}

export interface FounderStory {
  author_name: string;
  author_role: string;
  employer: string;
  company_size: string;
  vendor: string;
  users: number;
  current_plan_price_per_user_month: number;
  required_plan_price_per_user_month: number;
  price_multiple: number;
  annual_difference_usd: number;
  figures_confirmed: boolean;
}

const root = process.cwd();

function load<T>(file: string): T {
  // JSON_SCHEMA keeps dates as plain strings instead of turning them into Date objects.
  return yaml.load(fs.readFileSync(path.join(root, file), 'utf8'), {
    schema: yaml.JSON_SCHEMA,
  }) as T;
}

const STATUSES: Status[] = ['shame', 'fame', 'moved'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isHttpsUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https:\/\/\S+$/.test(value);
}

function validateVendor(v: Vendor, i: number): void {
  const where = `data/vendors.yaml entry ${i + 1} (${v?.name ?? 'unnamed'})`;
  const fail = (msg: string) => {
    throw new Error(`${where}: ${msg}`);
  };
  if (!v.name) fail('missing name');
  if (!STATUSES.includes(v.status)) fail(`status must be one of ${STATUSES.join(', ')}`);
  if (typeof v.verified !== 'boolean') fail('verified must be true or false');
  if (!v.verified) return; // unverified entries are never rendered, so they may be incomplete
  if (!isHttpsUrl(v.url)) fail('url must be an https URL');
  if (!isHttpsUrl(v.source_url)) fail('a verified entry needs an https source_url');
  if (v.pricing_url && !isHttpsUrl(v.pricing_url)) fail('pricing_url must be an https URL');
  if (!ISO_DATE.test(String(v.date_checked))) fail('date_checked must be YYYY-MM-DD');
  if (v.price_multiple !== null && v.price_multiple !== undefined) {
    if (typeof v.price_multiple !== 'number' || v.price_multiple <= 0)
      fail('price_multiple must be a positive number or null');
  }
  if (v.status === 'shame') {
    if (!v.cheapest_team_plan) fail('a shame entry needs cheapest_team_plan');
    if (!v.plan_required_to_enforce_mfa) fail('a shame entry needs plan_required_to_enforce_mfa');
  }
}

export function getVendors(): { shame: Vendor[]; fame: Vendor[]; moved: Vendor[] } {
  const all = load<Vendor[]>('data/vendors.yaml') ?? [];
  all.forEach(validateVendor);
  // Only verified entries are ever rendered.
  const verified = all.filter((v) => v.verified === true);
  const byName = (a: Vendor, b: Vendor) => a.name.localeCompare(b.name);
  const shame = verified
    .filter((v) => v.status === 'shame')
    // Biggest multiple first. Vendors who don't publish the price can't be
    // ranked, so they follow, in alphabetical order.
    .sort((a, b) => {
      if (a.price_multiple == null && b.price_multiple == null) return byName(a, b);
      if (a.price_multiple == null) return 1;
      if (b.price_multiple == null) return -1;
      return b.price_multiple - a.price_multiple || byName(a, b);
    });
  return {
    shame,
    fame: verified.filter((v) => v.status === 'fame').sort(byName),
    moved: verified.filter((v) => v.status === 'moved').sort(byName),
  };
}

export function getSignatories(): Signatory[] {
  const all = load<Signatory[] | null>('data/signatories.yaml') ?? [];
  all.forEach((s, i) => {
    if (!s.name || !s.role || !s.organisation || !ISO_DATE.test(String(s.date)))
      throw new Error(
        `data/signatories.yaml entry ${i + 1}: needs name, role, organisation and a YYYY-MM-DD date`,
      );
  });
  return all.sort((a, b) => String(a.date).localeCompare(String(b.date)) || a.name.localeCompare(b.name));
}

export function getFounderStory(): FounderStory {
  return load<FounderStory>('content/founder-story.yaml');
}

export function formatDate(iso: string): string {
  const [y, m, d] = String(iso).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatMultiple(n: number): string {
  return `${Number.isInteger(n) ? n : n.toFixed(n >= 10 ? 0 : 1).replace(/\.0$/, '')}×`;
}
