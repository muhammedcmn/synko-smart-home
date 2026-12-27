/**
 * Captures crisp 1440x900 viewport screenshots of Home sections (including FAQ + Footer)
 * and renders the Lighthouse HTML score summary header as crisp PNG images for the DOCX report.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const DIST_DIR = path.resolve('dist');
const BASE = '/synko-smart-home';
const PORT = 4398;
const OUT_DIR = path.resolve('docs/screenshots/live');
const LH_DIR = path.resolve('lighthouse-reports');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = 9231;

fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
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
        filePath = path.join(DIST_DIR, '404.html');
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
      if (res.ok) return;
    } catch {}
    await wait(250);
  }
  throw new Error('Chrome CDP failed to start');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (e) => {
      const m = JSON.parse(String(e.data));
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id);
        this.pending.delete(m.id);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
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
  close() { this.ws.close(); }
}

async function main() {
  const server = await startServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'synko-extra-'));
  const chrome = spawn(CHROME_PATH, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=${userDataDir}`, 'about:blank',
  ], { stdio: 'ignore' });

  try {
    await waitForChrome();
    const t = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    const cdp = new CDP(t.webSocketDebuggerUrl);
    await cdp.ready;
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // Home section captures at 1440x900
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}${BASE}/` });
    await wait(900);
    await cdp.send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
        const imgs = [...document.images];
        imgs.forEach(i => i.loading = 'eager');
        await Promise.all(imgs.map(i => i.complete ? Promise.resolve() : new Promise(r => { i.onload = r; i.onerror = r; setTimeout(r, 3000); })));
      })()`,
    });
    await wait(300);

    const sections = [
      { file: 'home-sec-ecosystem.png', selector: 'section:nth-of-type(2)' },
      { file: 'home-sec-dashboard.png', selector: '#live-dashboard' },
      { file: 'home-sec-darkband.png', selector: 'section:nth-of-type(4)' },
      { file: 'home-sec-faq.png', selector: '#faq' },
      { file: 'home-sec-footer.png', selector: 'footer' },
    ];
    for (const s of sections) {
      await cdp.send('Runtime.evaluate', {
        expression: `document.querySelector(${JSON.stringify(s.selector)})?.scrollIntoView({ behavior: 'instant', block: 'start' });`,
      });
      await wait(450);
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(OUT_DIR, s.file), Buffer.from(shot.data, 'base64'));
      console.log('Captured', s.file);
    }

    // Also capture Lighthouse Mobile & Desktop score report screenshots if HTML exists
    for (const mode of ['mobile', 'desktop']) {
      const htmlPath = path.join(LH_DIR, `${mode}.report.html`);
      if (fs.existsSync(htmlPath)) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 820, deviceScaleFactor: 1, mobile: false });
        await cdp.send('Page.navigate', { url: `file:///${htmlPath.replace(/\\/g, '/')}` });
        await wait(1600);
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(OUT_DIR, `lighthouse-${mode}.png`), Buffer.from(shot.data, 'base64'));
        console.log(`Captured lighthouse-${mode}.png`);
      }
    }

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
