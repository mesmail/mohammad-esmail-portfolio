// Post-build prerender: render the built SPA with headless Chromium and inline
// the resulting #root markup into dist/index.html, so crawlers and no-JS readers
// get the full page content (not just the static fallback). React re-mounts and
// takes over on load (createRoot replaces #root children — no hydration needed).
//
// Graceful by design: if Chromium/Playwright is unavailable, it logs a warning
// and exits 0, leaving the hand-authored static fallback in place.
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const INDEX = join(DIST, 'index.html');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
};

async function main() {
  if (!existsSync(INDEX)) {
    console.warn('[prerender] dist/index.html not found — skipping.');
    return;
  }

  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    console.warn('[prerender] Playwright not installed — keeping static fallback.');
    return;
  }

  const server = http.createServer(async (req, res) => {
    try {
      let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (urlPath === '/' || urlPath.endsWith('/')) urlPath += 'index.html';
      const filePath = normalize(join(DIST, urlPath));
      if (!filePath.startsWith(DIST) || !existsSync(filePath)) {
        // SPA fallback to index.html for unknown routes
        const body = await readFile(INDEX);
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        res.end(body);
        return;
      }
      const body = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
      res.end(body);
    } catch (e) {
      res.writeHead(500);
      res.end(String(e));
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  let browser;
  try {
    try {
      browser = await chromium.launch();
    } catch (launchErr) {
      // Fall back to a preinstalled Chromium if the project's Playwright has no
      // browser cached (e.g. local dev with a shared browser install).
      const candidates = [process.env.PLAYWRIGHT_CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean);
      const execPath = candidates.find((c) => existsSync(c));
      if (!execPath) throw launchErr;
      browser = await chromium.launch({ executablePath: execPath });
    }
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForFunction(() => {
      const r = document.getElementById('root');
      return r && r.children.length > 0;
    }, { timeout: 15000 });
    // give async collections (seed) a beat to render
    await page.waitForTimeout(600);

    const rendered = await page.evaluate(() => document.getElementById('root').innerHTML);
    if (!rendered || rendered.length < 500) {
      console.warn('[prerender] Rendered content too small — keeping static fallback.');
      return;
    }

    let html = await readFile(INDEX, 'utf8');
    // Replace the #root contents (greedy up to the last </div> before </body>).
    // Function replacer so `$` sequences in rendered HTML are not interpreted.
    const replaced = html.replace(
      /<div id="root">[\s\S]*<\/div>(\s*<\/body>)/,
      (_m, tail) => `<div id="root">${rendered}</div>${tail}`,
    );
    if (replaced === html) {
      console.warn('[prerender] Could not locate #root block — keeping static fallback.');
      return;
    }
    await writeFile(INDEX, replaced);
    console.log(`[prerender] Inlined ${rendered.length} chars of rendered content into dist/index.html`);
  } catch (e) {
    console.warn('[prerender] Render failed — keeping static fallback:', e.message);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

main().catch((e) => {
  console.warn('[prerender] Unexpected error — keeping static fallback:', e.message);
  process.exit(0);
});
