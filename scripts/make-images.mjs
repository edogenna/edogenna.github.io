// Renders public/og.png (link preview) and public/apple-touch-icon.png with
// headless Chrome. Run with `npm run og` after changing scripts/og-card.html.
// Set CHROME to the browser binary if it is not in the default macOS location.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root = resolve(import.meta.dirname, '..');

// Full-bleed square: iOS rounds the corners itself.
const icon = `<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180" style="display:block">
<rect width="32" height="32" fill="#0e1012"/>
<path d="M8 10l6 6-6 6" fill="none" stroke="#4fd1a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17 22h7" stroke="#4fd1a5" stroke-width="3" stroke-linecap="round"/>
</svg></body></html>`;

const shots = [
  { url: pathToFileURL(join(root, 'scripts/og-card.html')).href, out: 'public/og.png', size: '1200,630' },
  { url: `data:text/html,${encodeURIComponent(icon)}`, out: 'public/apple-touch-icon.png', size: '180,180' },
];

const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'));
try {
  for (const { url, out, size } of shots) {
    execFileSync(chrome, [
      '--headless',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--force-device-scale-factor=1',
      `--user-data-dir=${profile}`,
      `--window-size=${size}`,
      '--virtual-time-budget=3000',
      `--screenshot=${join(root, out)}`,
      url,
    ], { stdio: 'ignore' });
    console.log(`wrote ${out}`);
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
