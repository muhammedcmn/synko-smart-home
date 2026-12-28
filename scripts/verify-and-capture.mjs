/**
 * Launches a temporary static HTTP server for `dist/` (serving under `/synko-smart-home/`),
 * starts headless Google Chrome with CDP, audits responsive horizontal overflow at
 * 390px / 768px / 1440px across ALL routes, and captures Desktop (1440px) & Mobile (390px)
 * screenshots including the open mobile hamburger menu and 404 page.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const DIST_DIR = path.resolve('dist');
const BASE = '/synko-smart-home';
const PORT = 4399;
const OUT_DIR = path.resolve('docs/screenshots/live');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = 9229;

fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || '/').split('?')[0];
      if (!reqUrl.startsWith(BASE)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      let rel = reqUrl.slice(BASE.length) || '/';
      if (rel.endsWith('/')) rel += 'index.html';
      let filePath = path.join(DIST_DIR, rel);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        if (fs.existsSync(filePath + '.html')) {
          filePath = filePath + '.html';
        } else {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(fs.readFileSync(path.join(DIST_DIR, '404.html')));
          return;
        }
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForChrome() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`);
      if (res.ok) return await res.json();
    } catch {}
    await wait(250);
  }
  throw new Error('Chrome CDP did not start in time.');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(String(evt.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.consoleErrors.push(msg.params?.exceptionDetails?.text || 'Runtime exception');
      }
    });
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function capturePage(client, url, opts) {
  const { width, height, mobile = false, file, fullPage = false, clickSelector = null, scrollY = 0 } = opts;
  await client.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
  await client.send('Page.navigate', { url });
  await wait(1100);

  // Trigger scroll-reveal elements & force-load lazy images before full-page screenshot / final check
  if (fullPage || scrollY > 0) {
    await client.send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `
        (async () => {
          document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
          const imgs = [...document.images];
          imgs.forEach(img => { img.loading = 'eager'; });
          await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
            setTimeout(res, 4000);
          })));
          window.scrollTo(0, ${fullPage ? 0 : scrollY});
        })()
      `,
    });
    await wait(350);
  } else {
    await client.send('Runtime.evaluate', {
      expression: `document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));`,
    });
  }

  if (clickSelector) {
    await client.send('Runtime.evaluate', {
      expression: `document.querySelector(${JSON.stringify(clickSelector)})?.click();`,
    });
    await wait(350);
  }

  const metrics = await client.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.body.scrollHeight,
      brokenImages: [...document.images].filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src)
    })`,
  });

  const info = metrics.result.value;

  if (file) {
    let captureParams = { format: 'png' };
    if (fullPage) {
      const fullHeight = Math.min(info.scrollHeight, 8000);
      captureParams = {
        format: 'png',
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: fullHeight, scale: 1 },
      };
    }
    const shot = await client.send('Page.captureScreenshot', captureParams);
    fs.writeFileSync(path.join(OUT_DIR, file), Buffer.from(shot.data, 'base64'));
  }

  return info;
}

const ROUTES = [
  { key: 'home-tr', path: `${BASE}/`, shots: [
    { width: 1440, height: 900, file: 'home-tr-desktop-top.png' },
    { width: 1440, height: 900, fullPage: true, file: 'home-tr-desktop-full.png' },
    { width: 390, height: 844, mobile: true, file: 'home-tr-mobile-top.png' },
    { width: 390, height: 844, mobile: true, clickSelector: '#mobile-menu-toggle', file: 'mobile-menu-open.png' },
    { width: 390, height: 844, mobile: true, fullPage: true, file: 'home-tr-mobile-full.png' },
  ]},
  { key: 'home-en', path: `${BASE}/en/`, shots: [
    { width: 1440, height: 900, file: 'home-en-desktop-top.png' },
  ]},
  { key: 'ecosystem-tr', path: `${BASE}/ekosistem/`, shots: [
    { width: 1440, height: 900, file: 'ecosystem-desktop-top.png' },
    { width: 1440, height: 900, fullPage: true, file: 'ecosystem-desktop-full.png' },
    { width: 390, height: 844, mobile: true, file: 'ecosystem-mobile-top.png' },
  ]},
  { key: 'shop-tr', path: `${BASE}/magaza/`, shots: [
    { width: 1440, height: 900, file: 'shop-desktop-top.png' },
    { width: 1440, height: 900, fullPage: true, file: 'shop-desktop-full.png' },
    { width: 390, height: 844, mobile: true, file: 'shop-mobile-top.png' },
  ]},
  { key: 'scenario-tr', path: `${BASE}/senaryolar/ev-guvenligi/`, shots: [
    { width: 1440, height: 900, file: 'scenario-desktop-top.png' },
    { width: 1440, height: 900, fullPage: true, file: 'scenario-desktop-full.png' },
    { width: 390, height: 844, mobile: true, file: 'scenario-mobile-top.png' },
  ]},
  { key: 'contact-tr', path: `${BASE}/iletisim/`, shots: [
    { width: 1440, height: 900, file: 'contact-desktop-top.png' },
    { width: 390, height: 844, mobile: true, file: 'contact-mobile-top.png' },
  ]},
  { key: 'privacy-tr', path: `${BASE}/gizlilik/`, shots: [
    { width: 1440, height: 900, file: 'privacy-desktop-top.png' },
  ]},
  { key: 'terms-tr', path: `${BASE}/kullanim-kosullari/`, shots: [
    { width: 1440, height: 900, file: 'terms-desktop-top.png' },
  ]},
  { key: '404', path: `${BASE}/olmayan-sayfa/`, shots: [
    { width: 1440, height: 900, file: '404-desktop.png' },
    { width: 390, height: 844, mobile: true, file: '404-mobile.png' },
  ]},
];

async function main() {
  const server = await startServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'synko-chrome-'));
  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let exitCode = 0;
  try {
    await waitForChrome();
    const targetRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?about:blank`, { method: 'PUT' });
    const target = await targetRes.json();
    const client = new CDPClient(target.webSocketDebuggerUrl);
    await client.ready;
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    console.log('=== RESPONSIVE OVERFLOW & BROKEN IMAGE AUDIT ===');
    const summary = [];
    let failures = 0;

    for (const route of ROUTES) {
      const url = `http://127.0.0.1:${PORT}${route.path}`;

      // Check overflow at 390, 768, 1440
      for (const vp of [{ w: 390, h: 844, m: true }, { w: 768, h: 1024, m: true }, { w: 1440, h: 900, m: false }]) {
        const res = await capturePage(client, url, { width: vp.w, height: vp.h, mobile: vp.m, fullPage: true });
        const overflow = res.scrollWidth > res.innerWidth;
        const broken = res.brokenImages.length;
        if (overflow || broken > 0) failures++;
        const status = !overflow && broken === 0 ? 'PASS' : 'FAIL';
        console.log(`[${status}] ${route.key.padEnd(13)} @ ${String(vp.w).padStart(4)}px | scrollW=${res.scrollWidth}/${res.innerWidth} | brokenImg=${broken}`);
        summary.push({ route: route.key, width: vp.w, scrollWidth: res.scrollWidth, innerWidth: res.innerWidth, brokenImages: res.brokenImages });
      }

      // Capture required screenshots
      for (const shot of route.shots) {
        await capturePage(client, url, shot);
        console.log(`  -> Captured ${shot.file}`);
      }
    }

    if (client.consoleErrors.length > 0) {
      console.log('Console errors detected:', client.consoleErrors);
      failures += client.consoleErrors.length;
    }

    fs.writeFileSync(path.join(OUT_DIR, 'audit-summary.json'), JSON.stringify({ failures, summary, consoleErrors: client.consoleErrors }, null, 2));
    client.close();

    if (failures > 0) {
      console.error(`Audit completed with ${failures} issue(s).`);
      exitCode = 1;
    } else {
      console.log('ALL CHECKS PASSED: Zero overflow, zero broken images, zero console errors!');
    }
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
  process.exit(exitCode);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
