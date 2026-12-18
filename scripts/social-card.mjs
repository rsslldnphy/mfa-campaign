// Regenerates public/social-card.png (1200x630) from the tagline and strapline
// in site.config.mjs.
//
// Playwright is deliberately NOT a dependency of this site. To run this script:
//   npx --yes -p playwright node scripts/social-card.mjs
// or, with Playwright installed globally, set PLAYWRIGHT_PATH to its folder.
// The generated PNG is committed, so the normal build never needs a browser.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { site } from '../site.config.mjs';

const require = createRequire(process.env.PLAYWRIGHT_PATH ?? import.meta.url);
const { chromium } = require('playwright');

const font = fs
  .readFileSync(path.resolve('node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2'))
  .toString('base64');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Anton; src: url(data:font/woff2;base64,${font}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #ffd60a; font-family: Anton, Impact, sans-serif;
  color: #111; overflow: hidden; position: relative; }
.board { position: absolute; left: 150px; top: 30px; background: #fff; border: 10px solid #111;
  box-shadow: 16px 16px 0 #111; padding: 22px 44px 10px; transform: rotate(-3deg);
  font-size: 158px; line-height: .98; text-transform: uppercase; }
.board span { display: block; white-space: nowrap; }
.board em { font-style: normal; color: #c81e0e; text-transform: none;
  text-decoration: line-through; text-decoration-color: #111; text-decoration-thickness: 12px; }
.stick { position: absolute; left: 520px; top: 366px; width: 44px; height: 260px; background: #b98a4e;
  border: 8px solid #111; }
.strap { position: absolute; left: 0; right: 0; bottom: 0; height: 150px; background: #111; color: #ffd60a;
  text-align: center; padding-top: 18px; }
.strap b { display: block; font-weight: 400; font-size: 58px; line-height: 1.1; text-transform: uppercase;
  letter-spacing: .02em; }
.strap span { display: block; font-family: system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-weight: 700; font-size: 29px; line-height: 1.5; color: #fff; }
.domain { position: absolute; right: 44px; top: 40px; background: #111; color: #ffd60a;
  font-size: 34px; padding: 6px 16px 2px; letter-spacing: .03em; }
</style></head><body>
<div class="stick"></div>
<div class="board"><span>MFA,</span><span>not <em>MF-Pay</em></span></div>
<p class="strap"><b>${site.strapline}</b><span>${site.straplineDetail}</span></p>
<p class="domain">${site.domain}</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/social-card.png' });
await browser.close();
console.log('Wrote public/social-card.png');
