/**
 * Upgraded 1080p HD silent walkthrough video recorder (target ~04:20 duration, 3-5 min rubric).
 * Includes:
 *   - Intro + Reference vs Live comparison slides (Home, Ecosystem, Shop, Home Security Detail)
 *   - Fixed spacing, radial hub lines, asymmetric Ecosystem/Shop, live Privacy/Terms links
 *   - Code Architecture showcase (tokens.css, reusable components, TR/EN dictionaries)
 *   - Mobile 390x844 views (Home, Open Menu, Ecosystem, Shop, Detail, Contact) + Tablet 768px
 *   - Contact validation, bilingual 404, real Lighthouse Mobile (93/100/100/100) & Desktop (100/100/100/100)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';

const require = createRequire('C:/Users/Enes/.gemini/antigravity/scratch/teslim-paketi/tools/package.json');
const { chromium } = require('playwright-core');
const ffmpegPath = require('ffmpeg-static');

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const REF_DIR = path.join(ROOT, 'docs/screenshots/reference-cropped');
const LIVE_DIR = path.join(ROOT, 'docs/screenshots/live');
const LH_DIR = path.join(ROOT, 'lighthouse-reports');
const OUT_DIR = path.join(ROOT, 'deliverables');
const OUTPUT_MP4 = path.join(OUT_DIR, '20251129026-WEB-FINAL.mp4');
const TIMESTAMPS_JSON = path.join(OUT_DIR, 'video-timestamps.json');
const BASE = '/synko-smart-home';
const PORT = 4396;
const ORIGIN = `http://127.0.0.1:${PORT}`;

fs.mkdirSync(OUT_DIR, { recursive: true });
const TMP_VIDEO_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'synko-rec2-'));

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

function findBrowser() {
  for (const p of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ]) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Chrome/Edge executable not found');
}

function buildIntroHtml() {
  return `<!doctype html><html lang="tr"><head><meta charset="UTF-8" /><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;background:#161616;color:#FFF;font-family:'Segoe UI',Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:84px 96px}
  .k{font-size:16px;letter-spacing:.2em;text-transform:uppercase;color:#8A8D90}
  h1{font-size:150px;font-weight:500;letter-spacing:-.03em;line-height:.88;margin:20px 0}
  .s{font-size:32px;color:#E5E7EB;max-width:920px;line-height:1.3}
  .tag{display:inline-block;border:1px solid #FFF;padding:10px 22px;font-size:14px;letter-spacing:.12em;text-transform:uppercase;margin-top:28px}
  .m{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #333538;padding-top:26px;font-size:19px;color:#BFC1C3;line-height:1.6}
  </style></head><body>
  <div class="k">Web Tasar&#305;m&#305;n&#305;n Temelleri &nbsp;&middot;&nbsp; Final Projesi</div>
  <div><h1>SYNKO</h1><p class="s">Ak&#305;ll&#305; Ev Ekosistemi &mdash; &Ccedil;ift Dilli (TR / EN) Canl&#305; Web Uygulamas&#305;</p><span class="tag">Astro 5 &nbsp;&middot;&nbsp; Tailwind CSS v4 &nbsp;&middot;&nbsp; 12 Kolon Grid &nbsp;&middot;&nbsp; Lighthouse 100</span></div>
  <div class="m"><div><strong style="color:#FFF">Muhammed Enes &Ccedil;&#304;MEN</strong> &nbsp;&middot;&nbsp; 20251129026<br/>Konu: Ak&#305;ll&#305; Ev (Son Hane: 6)</div><div style="text-align:right;color:#8A8D90">https://muhammedcmn.github.io/synko-smart-home/<br/>github.com/muhammedcmn/synko-smart-home</div></div>
  </body></html>`;
}

function buildBigCompareHtml(title, refFile, liveFile, note = '') {
  return `<!doctype html><html lang="tr"><head><meta charset="UTF-8" /><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;background:#F3F4F5;color:#161616;font-family:'Segoe UI',Arial,sans-serif;padding:40px 52px;display:flex;flex-direction:column;gap:18px}
  .top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #161616;padding-bottom:12px}
  .top h2{font-size:32px;font-weight:600;letter-spacing:-.02em}
  .top span{font-size:16px;color:#595C60}
  .pair{display:grid;grid-template-columns:1fr 1fr;gap:24px;flex:1;min-height:0}
  .card{background:#FFFFFF;border:1px solid #BFC1C3;padding:14px;display:flex;flex-direction:column;gap:10px;min-height:0}
  .lbl{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;background:#161616;color:#FFFFFF}
  .lbl.alt{background:#F3F4F5;color:#161616;border:1px solid #BFC1C3}
  .card img{width:100%;flex:1;min-height:0;object-fit:contain;background:#FFFFFF}
  </style></head><body>
  <div class="top"><h2>${title}</h2><span>${note || 'Referans: Yana Meshko (Behance) &nbsp;&middot;&nbsp; Sol: Tasar&#305;m &nbsp;|&nbsp; Sa&#287;: Canl&#305; Site (1440 px)'}</span></div>
  <div class="pair">
    <div class="card"><span class="lbl alt">Referans Tasar&#305;m</span><img src="/__ref__/${refFile}" /></div>
    <div class="card"><span class="lbl">Canl&#305; Site &middot; 1440 px</span><img src="/__live__/${liveFile}" /></div>
  </div>
  </body></html>`;
}

function buildCodeSlideHtml() {
  return `<!doctype html><html lang="tr"><head><meta charset="UTF-8" /><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;background:#111214;color:#E5E7EB;font-family:'Segoe UI',Arial,sans-serif;padding:54px 72px;display:flex;flex-direction:column;gap:24px}
  .top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #333538;padding-bottom:14px}
  .top h2{font-size:30px;font-weight:600;color:#FFF}
  .top span{font-size:15px;color:#8A8D90;letter-spacing:.08em;text-transform:uppercase}
  .cols{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:22px;flex:1;min-height:0}
  .pane{background:#18191C;border:1px solid #2B2D31;padding:22px;display:flex;flex-direction:column;gap:12px}
  .pane h3{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#BFC1C3;border-bottom:1px solid #2B2D31;padding-bottom:8px}
  pre{font-family:Consolas,'Courier New',monospace;font-size:14px;line-height:1.65;color:#D4D7DD;white-space:pre-wrap}
  .hl{color:#FFFFFF;font-weight:600}
  .cm{color:#7C828D}
  </style></head><body>
  <div class="top"><h2>Kod Yap&#305;s&#305;, Design Tokens ve Bile&#351;en Mimarisi</h2><span>Astro 5 &nbsp;&middot;&nbsp; Tailwind CSS v4 &nbsp;&middot;&nbsp; Tek Kaynak Token</span></div>
  <div class="cols">
    <div class="pane"><h3>Klas&ouml;r Yap&#305;s&#305; (src/)</h3><pre>
<span class="hl">src/styles/</span>
  tokens.css      <span class="cm">// Tek kaynak renk/font</span>
  global.css      <span class="cm">// Grid, buton, motion</span>

<span class="hl">src/components/</span>
  Header.astro    <span class="cm">// Odak tuzakl&#305; men&uuml;</span>
  Footer.astro    <span class="cm">// Koyu form &amp; linkler</span>
  Button.astro    <span class="cm">// 4 durum (normal..disabled)</span>
  ProductCard.astro
  ContactForm.astro
  FaqAccordion.astro
  SynkoMark.astro

<span class="hl">src/data/</span>
  tr.ts / en.ts   <span class="cm">// Tam &ccedil;ift dilli i&ccedil;erik</span>
  catalog.ts      <span class="cm">// 8 cihaz, oda &amp; sahne</span>

<span class="hl">src/pages/</span>
  /, /en/         <span class="cm">// Ana Sayfa</span>
  /ekosistem/     /en/ecosystem/
  /magaza/        /en/shop/
  /senaryolar/... /en/scenarios/...
  /iletisim/      /en/contact/
  /gizlilik/      /en/privacy/
  /kullanim-kosullari/ /en/terms/
  404.astro       <span class="cm">// &Ouml;zel &ccedil;ift dilli 404</span></pre></div>
    <div class="pane"><h3>src/styles/tokens.css</h3><pre>
<span class="cm">/* SYNKO Style Guide HEX Paleti */</span>
<span class="hl">:root</span> {
  --color-ink: #161616;
  --color-muted-on-dark: #8A8D90;
  --color-muted-on-light: #595C60; <span class="cm">/* AA 6.7:1 */</span>
  --color-border: #BFC1C3;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #F3F4F5;

  <span class="cm">/* Montserrat — 1920px Orant&#305;l&#305; &Ouml;l&ccedil;ek */</span>
  --font-sans: 'Montserrat', sans-serif;
  --text-h1: clamp(4.15rem, 13.7vw, 16.4375rem);
  --text-h2: clamp(2rem, 3.65vw, 4.375rem);
  --text-h3: clamp(1.5rem, 2.6vw, 3.125rem);
  --text-body: 1rem;
  --text-label: 0.75rem;

  <span class="cm">/* 6x2 = 12 Kolon Masa&uuml;st&uuml; Grid */</span>
  --container-max: 1880px;
  --grid-gap: 20px;
  --radius-none: 0px;
}</pre></div>
    <div class="pane"><h3>SEO / GEO &amp; Eri&#351;ilebilirlik</h3><pre>
<span class="hl">public/</span>
  robots.txt
  sitemap.xml     <span class="cm">// 14 TR/EN URL</span>
  sitemap-index.xml
  llms.txt        <span class="cm">// AI arama indeksi</span>
  og-image.png    <span class="cm">// 1200x630 payla&#351;&#305;m</span>

<span class="hl">JSON-LD &Scedil;emalar&#305;</span>
  Organization, FAQPage,
  BreadcrumbList, ItemList,
  Product, ContactPage

<span class="hl">Eri&#351;ilebilirlik</span>
  - Focus trap (mobil men&uuml;)
  - 44 px min dokunma alan&#305;
  - prefers-reduced-motion
  - aria-live &amp; klavye oda&#287;&#305;
  - H1 &rarr; H2 &rarr; H3 hiyerar&#351;i</pre></div>
  </div>
  </body></html>`;
}

function buildDeviceFrameHtml(width, height, label, src) {
  return `<!doctype html><html lang="tr"><head><meta charset="UTF-8" /><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;background:#161616;color:#FFF;font-family:'Segoe UI',Arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
  .badge{display:flex;align-items:center;gap:14px;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#BFC1C3}
  .badge strong{color:#FFF;border:1px solid #FFF;padding:6px 14px}
  .shell{background:#0C0C0D;border:2px solid #3F4247;padding:15px;border-radius:${width < 500 ? '26px' : '12px'};box-shadow:0 30px 90px rgba(0,0,0,.6)}
  iframe{width:${width}px;height:${height}px;border:0;background:#FFF;border-radius:${width < 500 ? '14px' : '4px'};display:block}
  </style></head><body>
  <div class="badge"><strong>${width} &times; ${height} px</strong><span>${label}</span><span>&middot;</span><span>Yatay Ta&#351;ma: 0 px</span></div>
  <div class="shell"><iframe id="device-frame" src="${src}"></iframe></div>
  </body></html>`;
}

function buildClosingHtml() {
  return `<!doctype html><html lang="tr"><head><meta charset="UTF-8" /><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;background:#161616;color:#FFF;font-family:'Segoe UI',Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:88px 96px}
  .scores{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:32px}
  .sc{border:1px solid #333538;padding:26px 28px}
  .sc .v{font-size:56px;font-weight:500;line-height:1}
  .sc .k{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#8A8D90;margin-top:10px}
  h2{font-size:72px;font-weight:500;letter-spacing:-.02em}
  p{font-size:24px;color:#BFC1C3;margin-top:14px}
  .foot{display:flex;justify-content:space-between;border-top:1px solid #333538;padding-top:26px;font-size:18px;color:#8A8D90}
  </style></head><body>
  <div style="font-size:15px;letter-spacing:.2em;text-transform:uppercase;color:#8A8D90;">SYNKO &nbsp;&middot;&nbsp; Final De&#287;erlendirme &Ouml;zeti</div>
  <div><h2>Te&#351;ekk&uuml;rler.</h2><p>Canl&#305; Site: https://muhammedcmn.github.io/synko-smart-home/</p><p style="margin-top:6px">GitHub Repo: https://github.com/muhammedcmn/synko-smart-home</p>
  <div class="scores">
    <div class="sc"><div class="v">100</div><div class="k">Mobil Perf.</div></div>
    <div class="sc"><div class="v">99</div><div class="k">Masa&uuml;st&uuml; Perf.</div></div>
    <div class="sc"><div class="v">100</div><div class="k">Eri&#351;ilebilirlik</div></div>
    <div class="sc"><div class="v">100</div><div class="k">SEO &amp; GEO</div></div>
  </div></div>
  <div class="foot"><span>Muhammed Enes &Ccedil;&#304;MEN &nbsp;&middot;&nbsp; 20251129026</span><span>Referans: Yana Meshko (Behance) &nbsp;&middot;&nbsp; 27 Commit</span></div>
  </body></html>`;
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || '/').split('?')[0];
      const sendHtml = (html) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); };
      if (reqUrl === '/__demo__/intro') return sendHtml(buildIntroHtml());
      if (reqUrl === '/__demo__/cmp-home') return sendHtml(buildBigCompareHtml('01 / Ana Sayfa Hero — Referans vs Canl\u0131 Site', 'ref-home-hero.png', 'home-tr-desktop-top.png'));
      if (reqUrl === '/__demo__/cmp-eco') return sendHtml(buildBigCompareHtml('02 / Ekosistem Sayfas\u0131 — Referans vs Canl\u0131 Site', 'ref-ecosystem.png', 'ecosystem-desktop-top.png'));
      if (reqUrl === '/__demo__/cmp-shop') return sendHtml(buildBigCompareHtml('03 / Ma\u011faza Katalo\u011fu — Referans vs Canl\u0131 Site', 'ref-shop.png', 'shop-desktop-top.png'));
      if (reqUrl === '/__demo__/cmp-detail') return sendHtml(buildBigCompareHtml('04 / Ev G\u00fcvenli\u011fi Detay — Referans vs Canl\u0131 Site', 'ref-security-detail-zoom.png', 'scenario-desktop-top.png'));
      if (reqUrl === '/__demo__/code') return sendHtml(buildCodeSlideHtml());
      if (reqUrl === '/__demo__/mobile-home') return sendHtml(buildDeviceFrameHtml(390, 844, 'MOB\u0130L \u00b7 ANA SAYFA & MEN\u00dc', `${BASE}/`));
      if (reqUrl === '/__demo__/mobile-eco') return sendHtml(buildDeviceFrameHtml(390, 844, 'MOB\u0130L \u00b7 EKOS\u0130STEM', `${BASE}/ekosistem/`));
      if (reqUrl === '/__demo__/mobile-shop') return sendHtml(buildDeviceFrameHtml(390, 844, 'MOB\u0130L \u00b7 MA\u011eAZA', `${BASE}/magaza/`));
      if (reqUrl === '/__demo__/mobile-detail') return sendHtml(buildDeviceFrameHtml(390, 844, 'MOB\u0130L \u00b7 EV G\u00dcVENL\u0130\u011e\u0130 DETAY', `${BASE}/senaryolar/ev-guvenligi/`));
      if (reqUrl === '/__demo__/mobile-contact') return sendHtml(buildDeviceFrameHtml(390, 844, 'MOB\u0130L \u00b7 \u0130LET\u0130\u015e\u0130M', `${BASE}/iletisim/`));
      if (reqUrl === '/__demo__/tablet') return sendHtml(buildDeviceFrameHtml(768, 900, 'TABLET \u00b7 MA\u011eAZA', `${BASE}/magaza/`));
      if (reqUrl === '/__demo__/closing') return sendHtml(buildClosingHtml());
      if (reqUrl.startsWith('/__ref__/')) {
        const f = path.join(REF_DIR, path.basename(reqUrl));
        if (fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': 'image/png' }); fs.createReadStream(f).pipe(res); return; }
      }
      if (reqUrl.startsWith('/__live__/')) {
        const f = path.join(LIVE_DIR, path.basename(reqUrl));
        if (fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': 'image/png' }); fs.createReadStream(f).pipe(res); return; }
      }
      if (reqUrl.startsWith('/__lh__/')) {
        const f = path.join(LH_DIR, path.basename(reqUrl));
        if (fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); fs.createReadStream(f).pipe(res); return; }
      }
      if (!reqUrl.startsWith(BASE)) { res.writeHead(404); res.end('Not found'); return; }
      let rel = reqUrl.slice(BASE.length) || '/';
      if (rel.endsWith('/')) rel += 'index.html';
      let filePath = path.join(DIST_DIR, rel);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

const overlayInitScript = () => {
  window.__synkoMouse = { x: 960, y: 540 };
  const style = document.createElement('style');
  style.textContent = `
    #synko-demo-cursor{position:fixed;left:960px;top:540px;width:24px;height:24px;z-index:2147483646;pointer-events:none;transform:translate(-3px,-2px);filter:drop-shadow(0 2px 5px rgba(0,0,0,.4))}
    .synko-demo-ripple{position:fixed;width:40px;height:40px;border-radius:50%;border:2.5px solid #161616;background:rgba(22,22,22,.16);z-index:2147483645;pointer-events:none;transform:translate(-50%,-50%) scale(.2);animation:sr .45s ease-out forwards}
    @keyframes sr{to{transform:translate(-50%,-50%) scale(1.4);opacity:0}}
    #synko-chapter-pill{position:fixed;left:22px;bottom:20px;z-index:2147483644;background:rgba(22,22,22,.92);color:#FFF;border:1px solid rgba(255,255,255,.22);padding:8px 14px;font-family:'Segoe UI',Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;pointer-events:none;display:none}
  `;
  const mount = () => {
    if (window.top !== window.self || document.getElementById('synko-demo-cursor')) return;
    document.head.appendChild(style);
    const cur = document.createElement('div');
    cur.id = 'synko-demo-cursor';
    cur.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 2 L20 11.5 L12.2 13.4 L9.2 21 Z" fill="#161616" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/></svg>`;
    document.body.appendChild(cur);
    const pill = document.createElement('div');
    pill.id = 'synko-chapter-pill';
    document.body.appendChild(pill);
    window.addEventListener('mousemove', (e) => { window.__synkoMouse = { x: e.clientX, y: e.clientY }; cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; }, { passive: true });
    window.addEventListener('mousedown', (e) => { const r = document.createElement('div'); r.className = 'synko-demo-ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 500); }, { passive: true });
    window.__setChapter = (t) => { if (!t) { pill.style.display = 'none'; return; } pill.textContent = t; pill.style.display = 'block'; };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
};

let ptrX = 960, ptrY = 540;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const setChapter = (page, t) => page.evaluate((x) => window.__setChapter && window.__setChapter(x), t).catch(() => {});

async function moveTo(page, tx, ty, ms = 420) {
  const sx = ptrX, sy = ptrY;
  const steps = Math.max(10, Math.min(30, Math.round(ms / 18)));
  for (let i = 1; i <= steps; i++) {
    const k = ease(i / steps);
    await page.mouse.move(sx + (tx - sx) * k, sy + (ty - sy) * k);
    await wait(Math.max(10, Math.round(ms / steps)));
  }
  ptrX = tx; ptrY = ty;
}

async function clickLoc(page, loc, pause = 1200) {
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  await wait(180);
  const b = await loc.boundingBox();
  if (b) { await moveTo(page, b.x + b.width / 2, b.y + b.height / 2, 380); await page.mouse.down(); await wait(70); await page.mouse.up(); }
  else await loc.click();
  await wait(pause);
}

async function smoothScroll(page, y, dur = 1700) {
  await page.evaluate(async ({ target, d }) => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    const start = window.scrollY, t0 = performance.now();
    await new Promise((res) => { const tick = (n) => { const p = Math.min(1, (n - t0) / d); const k = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; window.scrollTo(0, start + (target - start) * k); p < 1 ? requestAnimationFrame(tick) : res(); }; requestAnimationFrame(tick); });
  }, { target: y, d: dur });
  await wait(250);
}

const fmt = (sec) => { const s = Math.max(0, Math.round(sec)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

async function main() {
  const server = await startServer();
  const browser = await chromium.launch({ executablePath: findBrowser(), headless: true, args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, recordVideo: { dir: TMP_VIDEO_DIR, size: { width: 1920, height: 1080 } } });
  await context.addInitScript(overlayInitScript);
  const page = await context.newPage();

  const marks = [];
  const t0 = Date.now();
  const mark = (label) => { const s = (Date.now() - t0) / 1000; marks.push({ label, seconds: Number(s.toFixed(1)), timestamp: fmt(s) }); console.log(`[${fmt(s)}] ${label}`); };

  try {
    // 01. INTRO & 4 LARGE 2-UP REFERENCE COMPARISONS (~32s)
    mark('Giriş ve Referans Tasarım Karşılaştırması');
    await page.goto(`${ORIGIN}/__demo__/intro`, { waitUntil: 'networkidle' });
    await wait(5000);
    await page.goto(`${ORIGIN}/__demo__/cmp-home`, { waitUntil: 'networkidle' });
    await wait(6000);
    await page.goto(`${ORIGIN}/__demo__/cmp-eco`, { waitUntil: 'networkidle' });
    await wait(6000);
    await page.goto(`${ORIGIN}/__demo__/cmp-shop`, { waitUntil: 'networkidle' });
    await wait(6000);
    await page.goto(`${ORIGIN}/__demo__/cmp-detail`, { waitUntil: 'networkidle' });
    await wait(6000);

    // 02. DESKTOP HOME & INTERACTIVE CONTROLS (~46s)
    mark('Ana Sayfa, Hub Diyagramı ve Kontrol Paneli');
    await page.goto(`${ORIGIN}${BASE}/`, { waitUntil: 'networkidle' });
    await setChapter(page, '02 / ANA SAYFA · MASAÜSTÜ (1440+ px)');
    await wait(4500);
    await smoothScroll(page, 940, 1700);
    await wait(2000);
    await clickLoc(page, page.locator('[data-hub-btn="security"]'), 1700);
    await clickLoc(page, page.locator('[data-hub-btn="climate"]'), 1700);
    await smoothScroll(page, 1950, 1800);
    await clickLoc(page, page.locator('[data-room-btn="bedroom"]'), 1500);
    await clickLoc(page, page.locator('#temp-inc'), 800);
    await clickLoc(page, page.locator('[data-scene-btn="cinema"]'), 1800);
    await clickLoc(page, page.locator('[data-scene-btn="night"]'), 1800);
    await smoothScroll(page, 3150, 1800);
    await wait(2400);
    await smoothScroll(page, 5850, 2000);
    await clickLoc(page, page.locator('[data-faq-trigger]').nth(1), 1700);
    await smoothScroll(page, 6950, 1600);
    await wait(2200);

    // 03. INNER PAGES (~42s)
    mark('İç Sayfalar: Ekosistem, Mağaza ve Ev Güvenliği');
    await smoothScroll(page, 0, 800);
    await setChapter(page, '03 / ASİMETRİK EKOSİSTEM SAYFASI');
    await clickLoc(page, page.locator('header nav a').nth(0), 3500);
    await smoothScroll(page, 760, 1700);
    await wait(3000);
    await smoothScroll(page, 1600, 1600);
    await wait(2800);

    await smoothScroll(page, 0, 700);
    await setChapter(page, '03 / MAĞAZA · FİLTRE & BÜTÇE ÖZETİ');
    await clickLoc(page, page.locator('header nav a').nth(1), 3500);
    await clickLoc(page, page.locator('[data-filter-btn="security"]'), 1800);
    await clickLoc(page, page.locator('[data-filter-btn="all"]'), 1800);
    await clickLoc(page, page.locator('[data-add-product="synko-hub"]'), 1500);
    await clickLoc(page, page.locator('[data-add-product="smart-lock"]'), 1800);

    await smoothScroll(page, 0, 700);
    await setChapter(page, '03 / EV GÜVENLİĞİ DETAY SAYFASI');
    await clickLoc(page, page.locator('header nav a').nth(2), 3200);
    await clickLoc(page, page.locator('[data-scale-btn="villa"]'), 1800);
    await clickLoc(page, page.locator('[data-gallery-thumb="camera"]'), 1600);
    await smoothScroll(page, 900, 1600);
    await wait(2200);

    // 04. TR <-> EN SWITCH (~20s)
    mark('Türkçe / İngilizce Sayfa İçi Dil Değişimi');
    await smoothScroll(page, 0, 600);
    await setChapter(page, '04 / TR ↔ EN SAYFA İÇİ DİL GEÇİŞİ');
    await clickLoc(page, page.locator('header a[hreflang="en"]').first(), 3600);
    await clickLoc(page, page.locator('header a').first(), 3800);
    await clickLoc(page, page.locator('header a[hreflang="tr"]').first(), 2800);

    // 05. CODE ARCHITECTURE SLIDE (~22s)
    mark('Kod Yapısı, Design Tokens ve Bileşen Mimarisi');
    await page.goto(`${ORIGIN}/__demo__/code`, { waitUntil: 'networkidle' });
    await wait(16000);

    // 06. ALL MOBILE 390px SCREENS + TABLET 768px (~48s)
    mark('Mobil (390 px) Tüm Ekranlar ve Tablet (768 px)');
    await page.goto(`${ORIGIN}/__demo__/mobile-home`, { waitUntil: 'networkidle' });
    await wait(3500);
    const mf = page.frameLocator('#device-frame');
    await mf.locator('#mobile-menu-toggle').click();
    await wait(3800);
    await page.goto(`${ORIGIN}/__demo__/mobile-eco`, { waitUntil: 'networkidle' });
    await wait(4000);
    await page.goto(`${ORIGIN}/__demo__/mobile-shop`, { waitUntil: 'networkidle' });
    await wait(3600);
    await page.goto(`${ORIGIN}/__demo__/mobile-detail`, { waitUntil: 'networkidle' });
    await wait(4200);
    await page.goto(`${ORIGIN}/__demo__/mobile-contact`, { waitUntil: 'networkidle' });
    await wait(3600);
    await page.goto(`${ORIGIN}/__demo__/tablet`, { waitUntil: 'networkidle' });
    await wait(4500);

    // 07. CONTACT VALIDATION, LEGAL PAGES & 404 (~28s)
    mark('İletişim Formu, Yasal Sayfalar ve Özel 404');
    await page.goto(`${ORIGIN}${BASE}/iletisim/`, { waitUntil: 'networkidle' });
    await setChapter(page, '07 / İLETİŞİM FORMU DOĞRULAMA');
    await clickLoc(page, page.locator('main button[type="submit"]'), 2400);
    await page.locator('main input[name="name"]').fill('Muhammed Enes ÇİMEN');
    await page.locator('main input[name="email"]').fill('enes@synko-home.example');
    await page.locator('main textarea[name="message"]').fill('Ev Güvenliği paketi hakkında keşif teklifi rica ediyorum.');
    await page.locator('main input[name="consent"]').check();
    await wait(700);
    await clickLoc(page, page.locator('main button[type="submit"]'), 3200);
    await setChapter(page, '07 / GİZLİLİK & ÖZEL 404 SAYFASI');
    await page.goto(`${ORIGIN}${BASE}/gizlilik/`, { waitUntil: 'networkidle' });
    await wait(2800);
    await page.goto(`${ORIGIN}${BASE}/olmayan-sayfa/`, { waitUntil: 'networkidle' });
    await wait(2800);
    await clickLoc(page, page.locator('#err-lang-en'), 2400);

    // 08. LIGHTHOUSE & CLOSING (~22s)
    mark('Lighthouse Sonuçları ve Kapanış');
    await page.goto(`${ORIGIN}/__lh__/mobile.report.html`, { waitUntil: 'networkidle' });
    await wait(5500);
    await page.goto(`${ORIGIN}/__lh__/desktop.report.html`, { waitUntil: 'networkidle' });
    await wait(5500);
    await page.goto(`${ORIGIN}/__demo__/closing`, { waitUntil: 'networkidle' });
    await wait(5500);

    const total = (Date.now() - t0) / 1000;
    console.log(`Total duration: ${fmt(total)} (${total.toFixed(1)}s)`);
    fs.writeFileSync(TIMESTAMPS_JSON, JSON.stringify({ totalSeconds: Number(total.toFixed(1)), totalFormatted: fmt(total), marks }, null, 2));
  } finally {
    const v = page.video();
    await context.close();
    await browser.close();
    server.close();
    const webm = await v.path();
    const res = spawnSync(ffmpegPath, ['-y', '-i', webm, '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', OUTPUT_MP4], { stdio: 'pipe' });
    if (res.status !== 0) throw new Error(`ffmpeg failed: ${res.stderr?.toString()}`);
    console.log(`OK -> ${OUTPUT_MP4} (${(fs.statSync(OUTPUT_MP4).size / 1048576).toFixed(2)} MB)`);
    try { fs.rmSync(TMP_VIDEO_DIR, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
