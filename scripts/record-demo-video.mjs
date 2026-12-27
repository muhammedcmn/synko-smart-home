/**
 * Records a smooth, silent 1080p HD (1920x1080 @ 30fps) walkthrough video of SYNKO Smart Home
 * suitable for recording Turkish voiceover directly on top for YouTube (target ~3:40 duration).
 *
 * Uses existing playwright-core & ffmpeg-static from C:/Users/Enes/.gemini/antigravity/scratch/teslim-paketi/tools
 * Outputs:
 *   - deliverables/20251129026-WEB-FINAL.mp4
 *   - deliverables/video-timestamps.json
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
const LH_DIR = path.join(ROOT, 'lighthouse-reports');
const OUT_DIR = path.join(ROOT, 'deliverables');
const OUTPUT_MP4 = path.join(OUT_DIR, '20251129026-WEB-FINAL.mp4');
const TIMESTAMPS_JSON = path.join(OUT_DIR, 'video-timestamps.json');
const BASE = '/synko-smart-home';
const PORT = 4397;
const ORIGIN = `http://127.0.0.1:${PORT}`;

fs.mkdirSync(OUT_DIR, { recursive: true });
const TMP_VIDEO_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'synko-rec-'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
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
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<title>SYNKO Intro</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1920px; height: 1080px; overflow: hidden;
    background: #161616; color: #FFFFFF;
    font-family: 'Segoe UI', Arial, sans-serif;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 80px 96px;
  }
  .kicker { font-size: 16px; letter-spacing: 0.2em; text-transform: uppercase; color: #8A8D90; }
  h1 { font-size: 148px; font-weight: 500; letter-spacing: -0.03em; line-height: 0.9; margin: 24px 0 20px; }
  .sub { font-size: 32px; color: #E5E7EB; font-weight: 400; max-width: 900px; line-height: 1.3; }
  .meta { display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid #333538; padding-top: 28px; }
  .meta-left { font-size: 20px; color: #BFC1C3; line-height: 1.6; }
  .meta-right { text-align: right; font-size: 18px; color: #8A8D90; line-height: 1.6; }
  .tag { display: inline-block; border: 1px solid #FFFFFF; padding: 10px 22px; font-size: 15px; letter-spacing: 0.12em; text-transform: uppercase; margin-top: 28px; }
</style>
</head>
<body>
  <div class="kicker">Web Tasar&#305;m&#305;n&#305;n Temelleri &nbsp;&middot;&nbsp; Final Projesi</div>
  <div>
    <h1>SYNKO</h1>
    <p class="sub">Ak&#305;ll&#305; Ev Ekosistemi &mdash; &Ccedil;ift Dilli (TR / EN) Canl&#305; Web Uygulamas&#305;</p>
    <span class="tag">Astro 5 &nbsp;&middot;&nbsp; Tailwind CSS v4 &nbsp;&middot;&nbsp; Lighthouse 100</span>
  </div>
  <div class="meta">
    <div class="meta-left"><strong>Muhammed Enes &Ccedil;&#304;MEN</strong> &nbsp;&middot;&nbsp; 20251129026<br/>Konu: Ak&#305;ll&#305; Ev (&Ouml;&#287;renci No Son Hane: 6)</div>
    <div class="meta-right">https://muhammedcmn.github.io/synko-smart-home/<br/>github.com/muhammedcmn/synko-smart-home</div>
  </div>
</body>
</html>`;
}

function buildReferenceSlideHtml() {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<title>Reference Design</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1920px; height: 1080px; overflow: hidden;
    background: #F3F4F5; color: #161616;
    font-family: 'Segoe UI', Arial, sans-serif;
    padding: 56px 72px; display: flex; flex-direction: column; gap: 28px;
  }
  .top { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1.5px solid #161616; padding-bottom: 16px; }
  .top h2 { font-size: 32px; font-weight: 600; letter-spacing: -0.02em; }
  .top span { font-size: 16px; color: #595C60; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; flex: 1; min-height: 0; }
  .card { background: #FFFFFF; border: 1px solid #BFC1C3; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
  .card label { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #595C60; }
  .card img { width: 100%; height: 100%; object-fit: contain; background: #FFFFFF; }
  .bottom { height: 300px; background: #FFFFFF; border: 1px solid #BFC1C3; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
  .bottom label { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #595C60; }
  .bottom img { width: 100%; flex: 1; min-height: 0; object-fit: contain; }
</style>
</head>
<body>
  <div class="top">
    <h2>Referans Tasar&#305;m: SYNKO &mdash; Yana Meshko (Behance)</h2>
    <span>behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard</span>
  </div>
  <div class="grid">
    <div class="card">
      <label>01 / Stil Rehberi (Montserrat &amp; HEX Renkler)</label>
      <img src="/__ref__/ref-styleguide.png" alt="Style Guide" />
    </div>
    <div class="card">
      <label>02 / Masa&uuml;st&uuml; Ana Sayfa Tasar&#305;m&#305;</label>
      <img src="/__ref__/ref-home-hero.png" alt="Home Hero Reference" />
    </div>
  </div>
  <div class="bottom">
    <label>03 / Mobil Ekran Tasar&#305;mlar&#305; (390 px)</label>
    <img src="/__ref__/ref-mobile-screens.png" alt="Mobile Screens Reference" />
  </div>
</body>
</html>`;
}

function buildDeviceFrameHtml(width, height, label, src) {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<title>${label}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1920px; height: 1080px; overflow: hidden;
    background: #161616; color: #FFFFFF;
    font-family: 'Segoe UI', Arial, sans-serif;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;
  }
  .badge {
    display: flex; align-items: center; gap: 16px;
    font-size: 14px; letter-spacing: 0.16em; text-transform: uppercase; color: #BFC1C3;
  }
  .badge strong { color: #FFFFFF; border: 1px solid #FFFFFF; padding: 6px 14px; }
  .shell {
    background: #0C0C0D; border: 2px solid #3F4247;
    padding: 16px; border-radius: ${width < 500 ? '28px' : '12px'};
    box-shadow: 0 30px 90px rgba(0,0,0,0.6);
  }
  iframe {
    width: ${width}px; height: ${height}px; border: 0; background: #FFFFFF;
    border-radius: ${width < 500 ? '14px' : '4px'}; display: block;
  }
</style>
</head>
<body>
  <div class="badge"><strong>${width} &times; ${height} px</strong><span>${label}</span><span>&middot;</span><span>Yatay Ta&#351;ma: 0 px</span></div>
  <div class="shell">
    <iframe id="device-frame" src="${src}"></iframe>
  </div>
</body>
</html>`;
}

function buildClosingHtml() {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<title>SYNKO Closing</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1920px; height: 1080px; overflow: hidden;
    background: #161616; color: #FFFFFF;
    font-family: 'Segoe UI', Arial, sans-serif;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 88px 96px;
  }
  .scores { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 32px; }
  .sc { border: 1px solid #333538; padding: 26px 28px; }
  .sc .v { font-size: 56px; font-weight: 500; line-height: 1; }
  .sc .k { font-size: 14px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A8D90; margin-top: 10px; }
  h2 { font-size: 72px; font-weight: 500; letter-spacing: -0.02em; }
  p { font-size: 24px; color: #BFC1C3; margin-top: 14px; }
  .foot { display: flex; justify-content: space-between; border-top: 1px solid #333538; padding-top: 26px; font-size: 18px; color: #8A8D90; }
</style>
</head>
<body>
  <div style="font-size:15px;letter-spacing:0.2em;text-transform:uppercase;color:#8A8D90;">SYNKO &nbsp;&middot;&nbsp; Final De&#287;erlendirme &Ouml;zeti</div>
  <div>
    <h2>Te&#351;ekk&uuml;rler.</h2>
    <p>Canl&#305; Site: https://muhammedcmn.github.io/synko-smart-home/</p>
    <p style="margin-top:6px;">GitHub Repo: https://github.com/muhammedcmn/synko-smart-home</p>
    <div class="scores">
      <div class="sc"><div class="v">100</div><div class="k">Masa&uuml;st&uuml; Perf.</div></div>
      <div class="sc"><div class="v">93</div><div class="k">Mobil Perf.</div></div>
      <div class="sc"><div class="v">100</div><div class="k">Eri&#351;ilebilirlik</div></div>
      <div class="sc"><div class="v">100</div><div class="k">SEO &amp; GEO</div></div>
    </div>
  </div>
  <div class="foot">
    <span>Muhammed Enes &Ccedil;&#304;MEN &nbsp;&middot;&nbsp; 20251129026</span>
    <span>Referans: Yana Meshko (Behance) &nbsp;&middot;&nbsp; 15 Commit</span>
  </div>
</body>
</html>`;
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || '/').split('?')[0];
      if (reqUrl === '/__demo__/intro') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(buildIntroHtml());
        return;
      }
      if (reqUrl === '/__demo__/reference') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(buildReferenceSlideHtml());
        return;
      }
      if (reqUrl === '/__demo__/mobile') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(buildDeviceFrameHtml(390, 844, 'MOB\u0130L G\u00D6R\u00DCN\u00DCM', `${BASE}/`));
        return;
      }
      if (reqUrl === '/__demo__/tablet') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(buildDeviceFrameHtml(768, 900, 'TABLET G\u00D6R\u00DCN\u00DCM', `${BASE}/magaza/`));
        return;
      }
      if (reqUrl === '/__demo__/closing') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(buildClosingHtml());
        return;
      }
      if (reqUrl.startsWith('/__ref__/')) {
        const f = path.join(REF_DIR, path.basename(reqUrl));
        if (fs.existsSync(f)) {
          res.writeHead(200, { 'Content-Type': 'image/png' });
          fs.createReadStream(f).pipe(res);
          return;
        }
      }
      if (reqUrl.startsWith('/__lh__/')) {
        const f = path.join(LH_DIR, path.basename(reqUrl));
        if (fs.existsSync(f)) {
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          fs.createReadStream(f).pipe(res);
          return;
        }
      }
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
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

// Persistent cursor + click ripple + tiny subtle chapter cue pill
const overlayInitScript = () => {
  window.__synkoMouse = { x: 960, y: 540 };
  const style = document.createElement('style');
  style.textContent = `
    #synko-demo-cursor {
      position: fixed; left: 960px; top: 540px; width: 24px; height: 24px;
      z-index: 2147483646; pointer-events: none;
      transform: translate(-3px, -2px);
      filter: drop-shadow(0 2px 5px rgba(0,0,0,0.4));
    }
    .synko-demo-ripple {
      position: fixed; width: 40px; height: 40px; border-radius: 50%;
      border: 2.5px solid #161616; background: rgba(22,22,22,0.16);
      z-index: 2147483645; pointer-events: none;
      transform: translate(-50%, -50%) scale(0.2);
      animation: synkoRip 0.45s ease-out forwards;
    }
    @keyframes synkoRip { to { transform: translate(-50%, -50%) scale(1.4); opacity: 0; } }
    #synko-chapter-pill {
      position: fixed; left: 22px; bottom: 20px; z-index: 2147483644;
      background: rgba(22,22,22,0.92); color: #FFFFFF;
      border: 1px solid rgba(255,255,255,0.22);
      padding: 8px 14px; font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 12px; font-weight: 600; letter-spacing: 0.1em;
      text-transform: uppercase; pointer-events: none; display: none;
    }
  `;
  const mount = () => {
    if (window.top !== window.self) return; // keep iframes clean
    if (document.getElementById('synko-demo-cursor')) return;
    document.head.appendChild(style);
    const cur = document.createElement('div');
    cur.id = 'synko-demo-cursor';
    cur.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 2 L20 11.5 L12.2 13.4 L9.2 21 Z" fill="#161616" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/></svg>`;
    document.body.appendChild(cur);
    const pill = document.createElement('div');
    pill.id = 'synko-chapter-pill';
    document.body.appendChild(pill);
    window.addEventListener('mousemove', (e) => {
      window.__synkoMouse = { x: e.clientX, y: e.clientY };
      cur.style.left = e.clientX + 'px';
      cur.style.top = e.clientY + 'px';
    }, { passive: true });
    window.addEventListener('mousedown', (e) => {
      const r = document.createElement('div');
      r.className = 'synko-demo-ripple';
      r.style.left = e.clientX + 'px';
      r.style.top = e.clientY + 'px';
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 500);
    }, { passive: true });
    window.__setChapter = (text) => {
      if (!text) { pill.style.display = 'none'; return; }
      pill.textContent = text;
      pill.style.display = 'block';
    };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
};

let ptrX = 960;
let ptrY = 540;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function setChapter(page, text) {
  await page.evaluate((t) => window.__setChapter && window.__setChapter(t), text).catch(() => {});
}

async function moveTo(page, tx, ty, ms = 520) {
  const sx = ptrX, sy = ptrY;
  const steps = Math.max(14, Math.min(40, Math.round(ms / 18)));
  for (let i = 1; i <= steps; i++) {
    const k = ease(i / steps);
    const x = sx + (tx - sx) * k;
    const y = sy + (ty - sy) * k;
    await page.mouse.move(x, y);
    await wait(Math.max(10, Math.round(ms / steps)));
  }
  ptrX = tx; ptrY = ty;
}

async function clickLocator(page, locator, pauseAfter = 1400) {
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await wait(250);
  const box = await locator.boundingBox();
  if (box) {
    await moveTo(page, box.x + box.width / 2, box.y + box.height / 2, 480);
    await page.mouse.down();
    await wait(90);
    await page.mouse.up();
  } else {
    await locator.click();
  }
  await wait(pauseAfter);
}

async function smoothScrollTo(page, targetY, durationMs = 2000) {
  await page.evaluate(
    async ({ y, dur }) => {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      const start = window.scrollY;
      const t0 = performance.now();
      await new Promise((res) => {
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const k = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          window.scrollTo(0, start + (y - start) * k);
          if (p < 1) requestAnimationFrame(tick);
          else res();
        };
        requestAnimationFrame(tick);
      });
    },
    { y: targetY, dur: durationMs }
  );
  await wait(350);
}

function fmtTime(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

async function main() {
  const server = await startServer();
  const browser = await chromium.launch({
    executablePath: findBrowser(),
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: TMP_VIDEO_DIR, size: { width: 1920, height: 1080 } },
  });
  await context.addInitScript(overlayInitScript);
  const page = await context.newPage();

  const marks = [];
  const tStart = Date.now();
  const mark = (label) => {
    const sec = (Date.now() - tStart) / 1000;
    marks.push({ label, seconds: Number(sec.toFixed(1)), timestamp: fmtTime(sec) });
    console.log(`[${fmtTime(sec)}] ${label}`);
  };

  try {
    // 1. INTRO & REFERENCE DESIGN (~26s)
    mark('Giriş ve Referans Tasarım');
    await page.goto(`${ORIGIN}/__demo__/intro`, { waitUntil: 'networkidle' });
    await wait(7000);
    await page.goto(`${ORIGIN}/__demo__/reference`, { waitUntil: 'networkidle' });
    await wait(12000);

    // 2. DESKTOP HOME & INTERACTIVE CONTROLS (~62s)
    mark('Ana Sayfa ve Etkileşimli Kontrol Paneli');
    await page.goto(`${ORIGIN}${BASE}/`, { waitUntil: 'networkidle' });
    await setChapter(page, '02 / ANA SAYFA · MASAÜSTÜ (1440+ px)');
    await wait(6500);

    // Ecosystem diagram + click subsystems
    await smoothScrollTo(page, 940, 2200);
    await wait(2500);
    await clickLocator(page, page.locator('[data-hub-btn="security"]'), 2400);
    await clickLocator(page, page.locator('[data-hub-btn="climate"]'), 2400);
    await clickLocator(page, page.locator('[data-hub-btn="automation"]'), 2400);

    // Interactive Dashboard
    await smoothScrollTo(page, 2000, 2400);
    await wait(2500);
    await clickLocator(page, page.locator('[data-room-btn="bedroom"]'), 2000);
    await clickLocator(page, page.locator('#temp-inc'), 1000);
    await clickLocator(page, page.locator('#temp-inc'), 1200);
    await clickLocator(page, page.locator('[data-scene-btn="cinema"]'), 2500);
    await clickLocator(page, page.locator('[data-scene-btn="night"]'), 2500);

    // Scroll through Dark Band, Mosaic, Build & Simple
    await smoothScrollTo(page, 3100, 2400);
    await wait(3500);
    await smoothScrollTo(page, 4050, 2600);
    await wait(3200);
    await smoothScrollTo(page, 5050, 2600);
    await wait(3200);

    // FAQ accordion + Footer
    await smoothScrollTo(page, 5950, 2400);
    await wait(2200);
    await clickLocator(page, page.locator('[data-faq-trigger]').nth(1), 2200);
    await clickLocator(page, page.locator('[data-faq-trigger]').nth(2), 2200);
    await smoothScrollTo(page, 7000, 2200);
    await wait(3500);

    // 3. INNER PAGES: ECOSYSTEM, SHOP, SCENARIO DETAIL (~62s)
    mark('İç Sayfalar: Ekosistem, Mağaza ve Ev Güvenliği');
    await smoothScrollTo(page, 0, 1200);
    await setChapter(page, '03 / EKOSİSTEM SAYFASI');
    await clickLocator(page, page.locator('header nav a').nth(0), 5000);
    await smoothScrollTo(page, 850, 2400);
    await wait(4000);
    await smoothScrollTo(page, 1700, 2200);
    await wait(4500);

    // Shop
    await smoothScrollTo(page, 0, 900);
    await setChapter(page, '03 / MAĞAZA · FİLTRE & BÜTÇE ÖZETİ');
    await clickLocator(page, page.locator('header nav a').nth(1), 4000);
    await clickLocator(page, page.locator('[data-filter-btn="security"]'), 2600);
    await clickLocator(page, page.locator('[data-filter-btn="all"]'), 2200);
    await page.locator('#shop-sort').selectOption('asc');
    await wait(2200);
    await clickLocator(page, page.locator('[data-add-product="synko-hub"]'), 2000);
    await clickLocator(page, page.locator('[data-add-product="smart-lock"]'), 2600);
    await smoothScrollTo(page, 750, 2000);
    await wait(3500);

    // Scenario Detail
    await smoothScrollTo(page, 0, 900);
    await setChapter(page, '03 / EV GÜVENLİĞİ SENARYO DETAY');
    await clickLocator(page, page.locator('header nav a').nth(2), 4500);
    await clickLocator(page, page.locator('[data-scale-btn="large"]'), 2400);
    await clickLocator(page, page.locator('[data-scale-btn="villa"]'), 2400);
    await clickLocator(page, page.locator('[data-gallery-thumb="camera"]'), 2000);
    await clickLocator(page, page.locator('[data-gallery-thumb="lock"]'), 2200);
    await smoothScrollTo(page, 950, 2200);
    await wait(3500);

    // 4. TR <-> EN LANGUAGE SWITCH (~26s)
    mark('Türkçe / İngilizce Dil Değiştirme Demosu');
    await smoothScrollTo(page, 0, 900);
    await setChapter(page, '04 / TR ↔ EN SAYFA İÇİ DİL DEĞİŞİMİ');
    await wait(2000);
    await clickLocator(page, page.locator('header a[hreflang="en"]').first(), 5000);
    await wait(3000);
    await clickLocator(page, page.locator('header a').first(), 5500); // English Home
    await wait(2500);
    await clickLocator(page, page.locator('header a[hreflang="tr"]').first(), 4000);

    // 5. MOBILE 390px + HAMBURGER MENU + TABLET 768px (~38s)
    mark('Mobil (390 px), Hamburger Menü ve Tablet (768 px)');
    await page.goto(`${ORIGIN}/__demo__/mobile`, { waitUntil: 'networkidle' });
    await wait(5500);
    const mobileFrame = page.frameLocator('#device-frame');
    await mobileFrame.locator('body').evaluate(() => window.scrollTo({ top: 900, behavior: 'smooth' }));
    await wait(4500);
    await mobileFrame.locator('body').evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await wait(2500);
    await mobileFrame.locator('#mobile-menu-toggle').click();
    await wait(5500);
    await mobileFrame.locator('#mobile-menu-drawer a').nth(3).click(); // Senaryolar
    await wait(5000);
    await mobileFrame.locator('body').evaluate(() => window.scrollTo({ top: 450, behavior: 'smooth' }));
    await wait(4000);

    // Tablet 768px
    await page.goto(`${ORIGIN}/__demo__/tablet`, { waitUntil: 'networkidle' });
    await wait(5500);
    const tabFrame = page.frameLocator('#device-frame');
    await tabFrame.locator('body').evaluate(() => window.scrollTo({ top: 600, behavior: 'smooth' }));
    await wait(4500);

    // 6. CONTACT VALIDATION & CUSTOM 404 (~28s)
    mark('İletişim Formu Doğrulama ve Özel 404 Sayfası');
    await page.goto(`${ORIGIN}${BASE}/iletisim/`, { waitUntil: 'networkidle' });
    await setChapter(page, '06 / İLETİŞİM FORMU DOĞRULAMA');
    await wait(3500);
    await clickLocator(page, page.locator('main button[type="submit"]'), 3200); // Empty validation errors
    await page.locator('main input[name="name"]').fill('Muhammed Enes ÇİMEN');
    await wait(600);
    await page.locator('main input[name="email"]').fill('enes@synko-home.example');
    await wait(600);
    await page.locator('main textarea[name="message"]').fill('Ev Güvenliği paketi için keşif ve kurulum teklifi almak istiyorum.');
    await wait(600);
    await page.locator('main input[name="consent"]').check();
    await wait(1200);
    await clickLocator(page, page.locator('main button[type="submit"]'), 4200);

    // Custom 404
    await setChapter(page, '06 / ÖZEL 404 SAYFASI');
    await page.goto(`${ORIGIN}${BASE}/olmayan-sayfa/`, { waitUntil: 'networkidle' });
    await wait(4000);
    await clickLocator(page, page.locator('#err-lang-en'), 3500);
    await clickLocator(page, page.locator('#err-lang-tr'), 3000);

    // 7. LIGHTHOUSE & CLOSING (~26s)
    mark('Lighthouse Performans, Erişilebilirlik ve SEO Sonuçları');
    await page.goto(`${ORIGIN}/__lh__/mobile.report.html`, { waitUntil: 'networkidle' });
    await wait(8000);
    await page.goto(`${ORIGIN}/__lh__/desktop.report.html`, { waitUntil: 'networkidle' });
    await wait(8000);
    await page.goto(`${ORIGIN}/__demo__/closing`, { waitUntil: 'networkidle' });
    await wait(7500);

    const totalSec = (Date.now() - tStart) / 1000;
    console.log(`Total recorded duration: ${fmtTime(totalSec)} (${totalSec.toFixed(1)}s)`);
    fs.writeFileSync(TIMESTAMPS_JSON, JSON.stringify({ totalSeconds: Number(totalSec.toFixed(1)), totalFormatted: fmtTime(totalSec), marks }, null, 2));
  } finally {
    const videoObj = page.video();
    await context.close();
    await browser.close();
    server.close();

    const webmPath = await videoObj.path();
    console.log(`Transcoding ${webmPath} -> ${OUTPUT_MP4}`);
    const res = spawnSync(
      ffmpegPath,
      [
        '-y',
        '-i', webmPath,
        '-r', '30',
        '-c:v', 'libx264',
        '-preset', 'medium',
        '-crf', '20',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        '-an',
        OUTPUT_MP4,
      ],
      { stdio: 'inherit' }
    );
    if (res.status !== 0) {
      throw new Error(`ffmpeg failed with exit code ${res.status}`);
    }
    const mb = (fs.statSync(OUTPUT_MP4).size / (1024 * 1024)).toFixed(2);
    console.log(`OK -> ${OUTPUT_MP4} (${mb} MB)`);

    try { fs.rmSync(TMP_VIDEO_DIR, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
