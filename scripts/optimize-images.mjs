import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ARTIFACT_DIR = 'C:\\Users\\Enes\\.gemini\\antigravity\\brain\\0b1b0219-0df9-494f-801a-646faeaf81a6';
const OUT_DIR = path.resolve('src/assets/images');
const PUBLIC_DIR = path.resolve('public');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_DIR, { recursive: true });

const mapping = [
  { src: 'hero_hub_1798329039404.jpg', out: 'hero-hub.webp', width: 1000, height: 1000, fit: 'cover' },
  { src: 'hub_isometric_1798329040464.jpg', out: 'hub-isometric.webp', width: 960, height: 960, fit: 'contain', bg: '#FFFFFF' },
  { src: 'living_room_1798329040548.jpg', out: 'living-room.webp', width: 1440, height: 810, fit: 'cover' },
  { src: 'dashboard_tablet_1798329038988.jpg', out: 'dashboard-tablet.webp', width: 960, height: 720, fit: 'cover' },
  { src: 'rotary_dimmer_1798329046645.jpg', out: 'rotary-dimmer.webp', width: 800, height: 800, fit: 'cover' },
  { src: 'minimalist_monochrome_smart_bedroom_1798329104595.jpg', out: 'bedroom-minimal.webp', width: 1000, height: 750, fit: 'cover' },
  { src: 'smart_home_controller_bars_1798329105833.jpg', out: 'ecosystem-bar.webp', width: 1440, height: 810, fit: 'cover' },
  { src: 'minimalist_thermostat_1798329107688.jpg', out: 'prod-thermostat.webp', width: 720, height: 720, fit: 'cover' },
  { src: 'smart_home_security_camera_1798329106182.jpg', out: 'prod-camera.webp', width: 720, height: 720, fit: 'cover' },
  { src: 'smart_door_lock_studio_1798329106844.jpg', out: 'prod-lock.webp', width: 720, height: 720, fit: 'cover' },
  { src: 'smart_motion_sensor_studio_1798329105887.jpg', out: 'prod-sensor.webp', width: 720, height: 720, fit: 'cover' },
  { src: 'smoke_detector_studio_1798329106554.jpg', out: 'prod-smoke.webp', width: 720, height: 720, fit: 'cover' },
  { src: 'minimalist_monochrome_profile_portrait_1798491172324.jpg', out: 'editorial-portrait.webp', width: 800, height: 800, fit: 'cover' },
];

async function run() {
  for (const item of mapping) {
    const srcPath = path.join(ARTIFACT_DIR, item.src);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing source image: ${srcPath}`);
    }
    const outPath = path.join(OUT_DIR, item.out);
    let pipeline = sharp(srcPath).resize({
      width: item.width,
      height: item.height,
      fit: item.fit,
      background: item.bg || '#F3F4F5',
      position: 'centre',
    });
    await pipeline.webp({ quality: 82, effort: 5 }).toFile(outPath);
    const stat = fs.statSync(outPath);
    console.log(`Generated ${item.out}: ${(stat.size / 1024).toFixed(1)} KB`);
  }

  // Create high-resolution Open Graph image (1200x630) compositing brand identity + hero hub
  const hubBuffer = await sharp(path.join(ARTIFACT_DIR, 'hero_hub_1798329039404.jpg'))
    .resize(580, 580, { fit: 'cover' })
    .toBuffer();

  const svgOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#161616"/>
      <text x="72" y="130" fill="#FFFFFF" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600" letter-spacing="4">SMART HOME ECOSYSTEM</text>
      <text x="72" y="290" fill="#FFFFFF" font-family="Arial, Helvetica, sans-serif" font-size="112" font-weight="500" letter-spacing="-2">SYNKO</text>
      <text x="72" y="365" fill="#BFC1C3" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="400">Everything, in sync.</text>
      <text x="72" y="410" fill="#8A8D90" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="400">Her &#351;ey, uyum i&#231;inde.</text>
      <rect x="72" y="510" width="210" height="48" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="94" y="541" fill="#FFFFFF" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="500">TR / EN · 2026</text>
    </svg>
  `);

  await sharp(svgOverlay)
    .composite([{ input: hubBuffer, left: 595, top: 25 }])
    .png({ quality: 90, compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, 'og-image.png'));

  const ogStat = fs.statSync(path.join(PUBLIC_DIR, 'og-image.png'));
  console.log(`Generated public/og-image.png: ${(ogStat.size / 1024).toFixed(1)} KB`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
