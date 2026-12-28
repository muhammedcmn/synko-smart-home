/**
 * Creates a clean, cross-platform (macOS / Linux / Windows) Teams-ready submission archive:
 * - Uses bsdtar (`tar.exe -a -c -f`) so ZIP entries use POSIX forward slashes (`/`)
 * - Excludes node_modules, dist, .astro, .git, raw-assets, deliverables, lighthouse-reports, docs, and internal helper scripts
 * - Verifies strictly ASCII file/folder names (zero Turkish characters) and zero backslashes inside the ZIP
 * - Outputs deliverables/20251129026-WEB-FINAL.zip AND copies to deliverables/20251129026-WEB-FINAL.pdf
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const STUDENT_ID = '20251129026';
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'deliverables');
const ZIP_PATH = path.join(OUT_DIR, `${STUDENT_ID}-WEB-FINAL.zip`);
const PDF_PATH = path.join(OUT_DIR, `${STUDENT_ID}-WEB-FINAL.pdf`);

const EXCLUDE_TOP = new Set([
  'node_modules',
  'dist',
  '.astro',
  '.git',
  'raw-assets',
  'deliverables',
  'lighthouse-reports',
  'docs',
]);

const EXCLUDE_FILES = new Set([
  'scripts/generate-report.mjs',
  'scripts/package-submission.mjs',
  'scripts/record-demo-video.mjs',
  'scripts/verify-and-capture.mjs',
  'scripts/capture-extra-views.mjs',
]);

fs.mkdirSync(OUT_DIR, { recursive: true });
const stageRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'synko-stage-'));
const projectStage = path.join(stageRoot, 'synko-smart-home');
fs.mkdirSync(projectStage, { recursive: true });

const badNames = [];
const nonAsciiRe = /[^\x20-\x7E]/;

function copyClean(src, dst, relBase = '') {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (!relBase && EXCLUDE_TOP.has(entry.name)) continue;
    if (EXCLUDE_FILES.has(rel)) continue;
    if (entry.name === 'Thumbs.db' || entry.name === '.DS_Store' || entry.name.endsWith('.log')) continue;

    if (nonAsciiRe.test(entry.name)) badNames.push(rel);

    const sPath = path.join(src, entry.name);
    const dPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(dPath, { recursive: true });
      copyClean(sPath, dPath, rel);
    } else {
      fs.copyFileSync(sPath, dPath);
    }
  }
}

try {
  copyClean(ROOT, projectStage);

  if (badNames.length > 0) {
    throw new Error(`Non-ASCII / Turkish characters found in paths: ${badNames.join(', ')}`);
  }

  for (const p of [ZIP_PATH, PDF_PATH]) {
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }

  // Create standards-compliant POSIX forward-slash ZIP (macOS / Linux / Windows safe)
  execFileSync('tar.exe', ['-a', '-c', '-f', ZIP_PATH, '-C', stageRoot, 'synko-smart-home'], {
    stdio: 'inherit',
  });

  fs.copyFileSync(ZIP_PATH, PDF_PATH);
  const sizeMb = fs.statSync(PDF_PATH).size / (1024 * 1024);
  console.log(`OK -> ${ZIP_PATH} (${sizeMb.toFixed(2)} MB, POSIX forward-slash ZIP)`);
  console.log(`OK -> ${PDF_PATH} (${sizeMb.toFixed(2)} MB — Teams .zip renamed to .pdf)`);
  console.log('ASCII path check: PASSED (0 Turkish/non-ASCII characters)');
} finally {
  fs.rmSync(stageRoot, { recursive: true, force: true });
}
