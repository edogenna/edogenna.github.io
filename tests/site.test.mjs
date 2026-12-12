// Checks on the built site. Builds it first, then reads the pages in dist/.
// Run with: npm test   (Node's own test runner; nothing to install)
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://edogenna.me';

const filesIn = (dir) => readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? filesIn(join(dir, e.name)) : [join(dir, e.name)]));

// The address a built file is served at: dist/index.html -> /, dist/404.html -> /404.html
const addressOf = (file) => `/${relative(dist, file).split(sep).join('/')}`.replace(/(^|\/)index\.html$/, '$1');

let pages; // address -> HTML

before(() => {
  execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build', '--silent'], { cwd: root, stdio: 'pipe' });
  pages = Object.fromEntries(filesIn(dist).filter((f) => f.endsWith('.html')).map((f) => [addressOf(f), readFileSync(f, 'utf8')]));
});

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Every <name ...> tag in the HTML, as an object of its attributes.
function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi'))].map(([, attrs]) => Object.fromEntries(
    [...attrs.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)]
      .map(([, key, a, b, c]) => [key.toLowerCase(), decode(a ?? b ?? c ?? '')])));
}

const part = (html, name) => html.match(new RegExp(`<${name}\\b[\\s\\S]*?</${name}>`, 'i'))?.[0] ?? '';
const textOf = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const isOtherSite = (url) => /^(https?:)?\/\//i.test(url) && new URL(url, SITE).origin !== SITE;

test('no words run into a link (the space before or after it is kept)', () => {
  for (const [address, html] of Object.entries(pages)) {
    const body = part(html, 'body');
    const glued = [...body.matchAll(/[\p{L}\p{N}]<a\b[^>]*>[^<]*<\/a>|<a\b[^>]*>[^<]*<\/a>[\p{L}\p{N}]/gu)].map((m) => textOf(m[0]));
    assert.deepEqual(glued, [], `${address}: links stuck to the word next to them`);
  }
});

test('links that open a new tab use rel="noopener"', () => {
  for (const [address, html] of Object.entries(pages)) {
    for (const a of tags(html, 'a').filter((a) => a.target === '_blank')) {
      assert.ok(/\bnoopener\b|\bnoreferrer\b/.test(a.rel ?? ''), `${address}: ${a.href} has rel="noopener"`);
    }
  }
});

// The site uses no third parties: no fonts, scripts, styles or images from other sites.
test('pages load nothing from other sites', () => {
  const FETCHED = /^(stylesheet|preload|modulepreload|prefetch|preconnect|dns-prefetch|icon|shortcut icon|apple-touch-icon|manifest)$/i;
  for (const [address, html] of Object.entries(pages)) {
    const urls = [
      ...['script', 'img', 'iframe', 'source', 'audio', 'video', 'embed', 'track'].flatMap((name) =>
        tags(html, name).flatMap((t) => [t.src, ...(t.srcset ?? '').split(',').map((s) => s.trim().split(/\s+/)[0])])),
      ...tags(html, 'link').filter((l) => FETCHED.test(l.rel ?? '')).map((l) => l.href),
      ...[...html.matchAll(/url\(\s*['"]?([^'")]+)/g)].map((m) => m[1]),
    ].filter(Boolean);
    assert.deepEqual(urls.filter(isOtherSite), [], `${address}: files from other sites`);
  }
  for (const file of filesIn(dist).filter((f) => f.endsWith('.css'))) {
    const css = readFileSync(file, 'utf8');
    const urls = [...css.matchAll(/url\(\s*['"]?([^'")]+)|@import\s+['"]([^'"]+)/g)].map((m) => m[1] ?? m[2]);
    assert.deepEqual(urls.filter(isOtherSite), [], `${addressOf(file)}: files from other sites`);
  }
});

test('the site sets no cookies', () => {
  for (const file of filesIn(dist).filter((f) => /\.(html|js|mjs)$/.test(f))) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /document\.cookie|cookieStore/, `${addressOf(file)} uses cookies`);
  }
});
