// GitHub Pages reads the custom domain from a CNAME file at the site root.
// Generated at build time so the domain stays in one place (site.config.mjs).
import { site } from '../../site.config.mjs';

export function GET() {
  return new Response(`${site.domain}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
