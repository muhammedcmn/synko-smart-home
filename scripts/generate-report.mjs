/**
 * Generates deliverables/20251129026-Muhammed_Enes_Cimen-WEB-FINAL.docx
 * - Clean native Calibri typography with running header & dynamic footer page numbers
 * - Real student info (Muhammed Enes CIMEN / 20251129026) and real vesikalik.png
 * - Cleanly cropped Behance reference boards + brightened Home Security detail crop
 * - Full desktop & mobile comparisons across ALL pages (Home, Menu, Ecosystem, Shop, Detail, Contact, Legal, 404)
 * - Explicit note explaining 6-col reference -> 12-col CSS Grid mapping and public Behance reference
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';

const OUT_PATH = path.resolve('deliverables/20251129026-Muhammed_Enes_Cimen-WEB-FINAL.docx');
const LIVE = (f) => path.resolve('docs/screenshots/live', f);
const REF = (f) => path.resolve('docs/screenshots/reference', f);
const CROPPED_DIR = path.resolve('docs/screenshots/reference-cropped');
const PHOTO_PATH = 'C:/Users/Enes/.gemini/antigravity/scratch/teslim-paketi/vesikalik.png';

const FONT = 'Calibri';
const INK = '161616';
const SUB = '4B5563';
const LIGHT_BG = 'F3F4F5';
const BORDER_COL = 'C5C8CC';
const PLACEHOLDER_RED = 'B91C1C';

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.mkdirSync(CROPPED_DIR, { recursive: true });

// Exact crop boxes tailored to each 1024x658 Behance screenshot
const REF_CROPS = {
  'ref-styleguide.png': { left: 96, top: 44, width: 816, height: 556 },
  'ref-home-hero.png': { left: 215, top: 145, width: 575, height: 465 },
  'ref-home-ecosystem.png': { left: 205, top: 55, width: 595, height: 492 },
  'ref-home-darkband.png': { left: 205, top: 52, width: 595, height: 488 },
  'ref-home-faq-footer.png': { left: 205, top: 54, width: 595, height: 500 },
  'ref-ecosystem.png': { left: 270, top: 82, width: 470, height: 460 },
  'ref-shop.png': { left: 100, top: 52, width: 800, height: 490 },
  'ref-grid-detail.png': { left: 100, top: 54, width: 800, height: 490 },
  'ref-mobile-screens.png': { left: 102, top: 142, width: 802, height: 390 },
};

async function prepareCleanRefs() {
  const out = {};
  for (const [name, crop] of Object.entries(REF_CROPS)) {
    const src = REF(name);
    const dst = path.join(CROPPED_DIR, name);
    await sharp(src).extract(crop).png({ compressionLevel: 9 }).toFile(dst);
    out[name] = dst;
  }

  // Dedicated brightened crop of the desktop Home Security spec sheet inside ref-grid-detail.png
  const detailDst = path.join(CROPPED_DIR, 'ref-security-detail-zoom.png');
  await sharp(REF('ref-grid-detail.png'))
    .extract({ left: 158, top: 145, width: 342, height: 222 })
    .modulate({ brightness: 1.95 })
    .sharpen()
    .png({ compressionLevel: 9 })
    .toFile(detailDst);
  out['ref-security-detail-zoom.png'] = detailDst;

  // Dedicated crop of the mobile Home Security detail screen inside ref-grid-detail.png
  const mobileDetailDst = path.join(CROPPED_DIR, 'ref-mobile-detail-zoom.png');
  await sharp(REF('ref-grid-detail.png'))
    .extract({ left: 635, top: 148, width: 100, height: 280 })
    .modulate({ brightness: 1.9 })
    .sharpen()
    .png({ compressionLevel: 9 })
    .toFile(mobileDetailDst);
  out['ref-mobile-detail-zoom.png'] = mobileDetailDst;

  return out;
}

async function loadImageRun(filePath, targetWidth, maxHeight = 360) {
  const meta = await sharp(filePath).metadata();
  const srcW = meta.width || targetWidth;
  const srcH = meta.height || targetWidth;
  let drawW = targetWidth;
  let drawH = Math.round((srcH / srcW) * drawW);
  if (drawH > maxHeight) {
    drawH = maxHeight;
    drawW = Math.round((srcW / srcH) * drawH);
  }
  const encodeW = Math.min(Math.max(drawW * 2, 720), srcW);
  const buf = await sharp(filePath)
    .resize({ width: encodeW, withoutEnlargement: true })
    .jpeg({ quality: 92, mozjpeg: true })
    .toBuffer();

  return new ImageRun({
    type: 'jpg',
    data: buf,
    transformation: { width: drawW, height: drawH },
  });
}

async function loadPortraitRun(filePath, targetW = 132) {
  const buf = await sharp(filePath).png().toBuffer();
  const meta = await sharp(buf).metadata();
  const targetH = Math.round(((meta.height || 177) / (meta.width || 130)) * targetW);
  return new ImageRun({
    type: 'png',
    data: buf,
    transformation: { width: targetW, height: targetH },
  });
}

function border(color = BORDER_COL, size = 4) {
  const b = { style: BorderStyle.SINGLE, size, color };
  return { top: b, bottom: b, left: b, right: b };
}

function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 120, after: 140, line: 276 },
    border: { bottom: { color: INK, space: 4, style: BorderStyle.SINGLE, size: 12 } },
    children: [new TextRun({ text, font: FONT, bold: true, size: 28, color: INK })],
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 185, after: 80, line: 276 },
    children: [new TextRun({ text, font: FONT, bold: true, size: 22, color: INK })],
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    spacing: { before: opts.before ?? 0, after: opts.after ?? 90, line: opts.line ?? 276 },
    alignment: opts.align || AlignmentType.LEFT,
    children: [
      new TextRun({
        text,
        font: FONT,
        size: opts.size || 20,
        bold: !!opts.bold,
        italics: !!opts.italics,
        color: opts.color || '26292E',
      }),
    ],
  });
}

function bullet(label, text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 65, line: 268 },
    children: [
      new TextRun({ text: `${label}: `, font: FONT, bold: true, size: 19, color: INK }),
      new TextRun({ text, font: FONT, size: 19, color: '333840' }),
    ],
  });
}

function linkRow(label, url, isPlain = false, isHighlight = false) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: 30, type: WidthType.PERCENTAGE },
        borders: border(),
        shading: { fill: LIGHT_BG, type: ShadingType.CLEAR },
        margins: { top: 85, bottom: 85, left: 130, right: 130 },
        verticalAlign: VerticalAlign.CENTER,
        children: [para(label, { bold: true, size: 19, color: INK, after: 0 })],
      }),
      new TableCell({
        width: { size: 70, type: WidthType.PERCENTAGE },
        borders: border(),
        margins: { top: 85, bottom: 85, left: 130, right: 130 },
        verticalAlign: VerticalAlign.CENTER,
        children: [
          new Paragraph({
            spacing: { after: 0, line: 260 },
            children: isPlain
              ? [new TextRun({ text: url, font: FONT, bold: isHighlight, size: 19, color: isHighlight ? PLACEHOLDER_RED : INK })]
              : [
                  new ExternalHyperlink({
                    link: url,
                    children: [new TextRun({ text: url, font: FONT, size: 18, color: '0F4C81', underline: {} })],
                  }),
                ],
          }),
        ],
      }),
    ],
  });
}

async function sideBySide(leftTitle, leftPath, rightTitle, rightPath, imgWidth = 290, maxH = 215) {
  const leftImg = await loadImageRun(leftPath, imgWidth, maxH);
  const rightImg = await loadImageRun(rightPath, imgWidth, maxH);
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: border(INK, 4),
            shading: { fill: INK, type: ShadingType.CLEAR },
            margins: { top: 65, bottom: 65, left: 100, right: 100 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                children: [new TextRun({ text: leftTitle, font: FONT, bold: true, size: 17, color: 'FFFFFF' })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: border(INK, 4),
            shading: { fill: INK, type: ShadingType.CLEAR },
            margins: { top: 65, bottom: 65, left: 100, right: 100 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                children: [new TextRun({ text: rightTitle, font: FONT, bold: true, size: 17, color: 'FFFFFF' })],
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: border(),
            shading: { fill: 'FAFAFB', type: ShadingType.CLEAR },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 90, bottom: 90, left: 80, right: 80 },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [leftImg] })],
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: border(),
            shading: { fill: 'FAFAFB', type: ShadingType.CLEAR },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 90, bottom: 90, left: 80, right: 80 },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [rightImg] })],
          }),
        ],
      }),
    ],
  });
}

async function singleFigure(title, filePath, imgWidth = 560, maxH = 330) {
  const img = await loadImageRun(filePath, imgWidth, maxH);
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: border(INK, 4),
            shading: { fill: LIGHT_BG, type: ShadingType.CLEAR },
            margins: { top: 65, bottom: 65, left: 110, right: 110 },
            children: [para(title, { bold: true, size: 18, color: INK, after: 0 })],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            borders: border(),
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 90, bottom: 90, left: 85, right: 85 },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [img] })],
          }),
        ],
      }),
    ],
  });
}

function spacer(pts = 110) {
  return new Paragraph({ spacing: { before: 0, after: pts }, children: [] });
}

async function build() {
  const refPaths = await prepareCleanRefs();
  const portrait = await loadPortraitRun(PHOTO_PATH, 132);
  const children = [];

  // ==================== COVER PAGE ====================
  children.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { before: 500, after: 100 },
      children: [new TextRun({ text: 'WEB TASARIMININ TEMELLERİ  ·  FİNAL SINAVI RAPORU', font: FONT, bold: true, size: 22, color: SUB })],
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 40 },
      children: [new TextRun({ text: 'SYNKO', font: FONT, bold: true, size: 104, color: INK })],
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 120 },
      children: [new TextRun({ text: 'Akıllı Ev Ekosistemi — Çift Dilli (TR / EN) Web Uygulaması', font: FONT, bold: true, size: 28, color: INK })],
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 340 },
      border: { bottom: { color: INK, space: 10, style: BorderStyle.SINGLE, size: 20 } },
      children: [new TextRun({ text: 'Arayüz Tasarımından Canlı, Responsive ve Erişilebilir Web Sitesine Uygulama Raporu', font: FONT, italics: true, size: 21, color: SUB })],
    }),

    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 26, type: WidthType.PERCENTAGE },
              borders: border(INK, 6),
              shading: { fill: LIGHT_BG, type: ShadingType.CLEAR },
              verticalAlign: VerticalAlign.CENTER,
              margins: { top: 140, bottom: 140, left: 100, right: 100 },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [portrait] })],
            }),
            new TableCell({
              width: { size: 74, type: WidthType.PERCENTAGE },
              borders: border(INK, 6),
              verticalAlign: VerticalAlign.CENTER,
              margins: { top: 150, bottom: 150, left: 220, right: 180 },
              children: [
                para('ÖĞRENCİ BİLGİLERİ', { bold: true, size: 17, color: SUB, after: 70 }),
                para('Ad Soyad:  Muhammed Enes ÇİMEN', { bold: true, size: 23, color: INK, after: 60 }),
                para('Öğrenci No:  20251129026', { bold: true, size: 23, color: INK, after: 60 }),
                para('Cep Telefonu:  [CEP TELEFONU NUMARANIZI YAZINIZ]', { bold: true, size: 20, color: PLACEHOLDER_RED, after: 60 }),
                para('Konu:  Akıllı Ev (Öğrenci No Son Hane: 6 — Çift)', { size: 19, color: '26292E', after: 50 }),
                para('Teslim Tarihi:  29.12.2026', { size: 19, color: '26292E', after: 0 }),
              ],
            }),
          ],
        }),
      ],
    }),

    spacer(240),
    para('PROJE VE REFERANS BAĞLANTILARI', { bold: true, size: 18, color: INK, after: 80 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        linkRow('Canlı Web Sitesi (URL)', 'https://muhammedcmn.github.io/synko-smart-home/'),
        linkRow('GitHub Deposu (Public)', 'https://github.com/muhammedcmn/synko-smart-home'),
        linkRow('YouTube Tanıtım Videosu', "[VİDEOYU YOUTUBE'A YÜKLEDİKTEN SONRA LİNKİNİ YAPIŞTIRIN]", true, true),
        linkRow('Referans Tasarım (Behance)', 'https://www.behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard'),
        linkRow('Referans Tasarımcı', 'Yana Meshko — Herkese açık paylaşılan Behance UX/UI vaka çalışması (akademik referans)', true, false),
      ],
    }),

    spacer(190),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            ['Mobil Lighthouse', '93+ / 100 / 100 / 100'],
            ['Masaüstü Lighthouse', '100 / 100 / 100 / 100'],
            ['Responsive Test', '27 / 27 PASS (0 Taşma)'],
            ['GitHub Commit', '21+ Commit (2 Gün)'],
          ].map(([k, v]) =>
            new TableCell({
              width: { size: 25, type: WidthType.PERCENTAGE },
              borders: border(INK, 4),
              shading: { fill: INK, type: ShadingType.CLEAR },
              margins: { top: 90, bottom: 90, left: 80, right: 80 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 25 },
                  children: [new TextRun({ text: k, font: FONT, size: 15, color: 'C5C8CC' })],
                }),
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 0 },
                  children: [new TextRun({ text: v, font: FONT, bold: true, size: 17, color: 'FFFFFF' })],
                }),
              ],
            })
          ),
        }),
      ],
    }),

    new Paragraph({ children: [new PageBreak()] }),
  );

  // ==================== SECTION 1: STYLE GUIDE & ARCHITECTURE ====================
  children.push(
    heading1('1. Proje Özeti, Stil Rehberi ve Grid Mimarisi'),
    para(
      'Grafik Animasyon 1 dersi alınmadığı için sınav yönergesi doğrultusunda Behance platformunda herkese açık olarak paylaşılan "SYNKO — Smart Home Website & Dashboard" (Tasarımcı: Yana Meshko) arayüz çalışması akademik eğitim amacıyla referans alınmıştır. Tasarımın monokrom endüstriyel estetiği, HEX renk kodları, 8 kademeli Montserrat tipografi ölçeği ve masaüstü/mobil ekran hiyerarşisi Astro 5 ve Tailwind CSS v4 ile koda aktarılmıştır.'
    ),
    para(
      'Grid Eşleştirme Notu: Orijinal Behance masaüstü tasarımı 6 ana kolona (1920 px çerçeve, 1880 px içerik, 20 px kenar/aralık) dayanmaktadır. Sınav yönergesindeki 12 kolonlu yapı kriterini karşılamak üzere her ana kolon 2 alt kolona bölünerek (6 × 2 = 12 kolon) CSS Grid (`grid-template-columns: repeat(12, minmax(0, 1fr))`) ile uygulanmıştır. Tablet görünümünde 6 kolon, 390 px mobilde ise tek kolonlu akış korunmuştur.',
      { bold: true, size: 19, color: INK }
    ),

    heading2('1.1 Renk Paleti (Tek Kaynak: src/styles/tokens.css)'),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          children: ['Örnek', 'CSS Token', 'HEX', 'Kullanım Alanı / Kontrast'].map((h, i) =>
            new TableCell({
              width: { size: [10, 28, 14, 48][i], type: WidthType.PERCENTAGE },
              borders: border(INK, 4),
              shading: { fill: INK, type: ShadingType.CLEAR },
              margins: { top: 65, bottom: 65, left: 95, right: 95 },
              children: [para(h, { bold: true, size: 17, color: 'FFFFFF', after: 0 })],
            })
          ),
        }),
        ...[
          ['161616', '--color-ink', '#161616', 'Ana metin, butonlar ve koyu yüzeyler (18.2:1 kontrast)'],
          ['8A8D90', '--color-muted-on-dark', '#8A8D90', 'Koyu yüzey (#161616) ikincil metin (5.5:1 WCAG AA)'],
          ['595C60', '--color-muted-on-light', '#595C60', 'Açık yüzey ikincil metin (6.7:1 WCAG AA uyarlama)'],
          ['BFC1C3', '--color-border', '#BFC1C3', 'Çizgiler, diyagram bağlantıları ve ayırıcılar'],
          ['FFFFFF', '--color-surface', '#FFFFFF', 'Ana açık zemin ve koyu blok içi metinler'],
          ['F3F4F5', '--color-surface-subtle', '#F3F4F5', 'Ürün görsel çerçeveleri ve stüdyo panelleri'],
        ].map(([hex, tok, label, desc]) =>
          new TableRow({
            children: [
              new TableCell({ borders: border(), shading: { fill: hex, type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 60, right: 60 }, children: [para('', { after: 0 })] }),
              new TableCell({ borders: border(), margins: { top: 60, bottom: 60, left: 95, right: 95 }, children: [para(tok, { size: 17, bold: true, color: INK, after: 0 })] }),
              new TableCell({ borders: border(), margins: { top: 60, bottom: 60, left: 95, right: 95 }, children: [para(label, { size: 17, bold: true, color: INK, after: 0 })] }),
              new TableCell({ borders: border(), margins: { top: 60, bottom: 60, left: 95, right: 95 }, children: [para(desc, { size: 17, after: 0 })] }),
            ],
          })
        ),
      ],
    }),

    heading2('1.2 Tipografi Ölçeği (Montserrat — 1920 px Orantılı Akışkan Ölçek)'),
    bullet('H1 Display Wordmark (SYNKO)', 'Medium 500 · clamp(4.15rem, 13.7vw, 16.4375rem) (1920 px’de 263 px) · satır aralığı 0.88'),
    bullet('H2 Ana Başlık', 'Medium 500 · clamp(2rem, 3.65vw, 4.375rem) (1440 px’de ~52.5 px, 1920 px’de 70 px)'),
    bullet('H3 Bölüm Başlığı', 'Medium 500 · clamp(1.5rem, 2.6vw, 3.125rem) (1440 px’de ~37.5 px, 1920 px’de 50 px)'),
    bullet('H4 / Kart Başlığı / Body / Label', 'Medium 20 px · SemiBold 16 px · Regular 16 px · Medium 12 px (uppercase)'),

    heading2('1.3 Sayfa Haritası (Türkçe ↔ İngilizce Sayfa İçi Dil Değiştirme)'),
    bullet('Ana Sayfa', '/  ↔  /en/ (Hero, bağlantı çizgili hub diyagramı, canlı oda paneli, SSS)'),
    bullet('Ekosistem', '/ekosistem/  ↔  /en/ecosystem/ (Asimetrik 4 sütunlu düzen + protokol matrisi)'),
    bullet('Mağaza', '/magaza/  ↔  /en/shop/ (Asimetrik SYNKO HUB vurgulu katalog + filtre/sıralama/bütçe)'),
    bullet('Ev Güvenliği Senaryosu', '/senaryolar/ev-guvenligi/  ↔  /en/scenarios/home-security/ (Teknik tablo, ölçek seçici, galeri)'),
    bullet('İletişim', '/iletisim/  ↔  /en/contact/ (İstemci doğrulamalı erişilebilir form ve pasif buton örneği)'),
    bullet('Gizlilik & Kullanım Koşulları', '/gizlilik/ ↔ /en/privacy/ ve /kullanim-kosullari/ ↔ /en/terms/'),
    bullet('Özel 404 Sayfası', '/404.html (Otomatik dil algılamalı TR/EN monokrom hata sayfası)'),

    heading2('1.4 Erişilebilirlik ve Etkileşim İyileştirmeleri'),
    bullet('Klavye & Mobil Erişim', 'Mobil menü açıkken Tab odak tuzağı (focus trap) ve Esc ile kapatma; parlaklık kaydırıcısında 44 px dokunma alanı ve belirgin klavye odak halkası; Mağaza’da H1→H2→H3 başlık sırası; ekran okuyucu için aria-live bölgeleri.'),
    bullet('SEO / GEO', 'Her sayfada ayrı title ve meta description, hreflang, Open Graph (og-image.png), sitemap-index.xml, sitemap.xml (14 URL), robots.txt, llms.txt ve JSON-LD şemaları.'),

    new Paragraph({ children: [new PageBreak()] }),
  );

  // ==================== SECTION 2: SIDE-BY-SIDE COMPARISONS ====================
  children.push(
    heading1('2. Referans Tasarım ve Canlı Site Karşılaştırması'),
    para('Aşağıdaki karşılaştırmalarda Behance arayüz öğeleri kırpılmış referans tasarımlar (sol) ile canlı yayınlanan SYNKO web sitesi ekran görüntüleri (sağ) masaüstü (1440 px) ve mobil (390 px) çözünürlüklerde yan yana yer almaktadır.'),
    await singleFigure('Referans Stil Rehberi — Montserrat Tipografi Ölçeği ve HEX Renk Kodları (Yana Meshko)', refPaths['ref-styleguide.png'], 530, 315),
    spacer(120),
    await sideBySide('REFERANS — Ana Sayfa Hero (Masaüstü)', refPaths['ref-home-hero.png'], 'CANLI SİTE — Ana Sayfa Hero (1440 px, TR)', LIVE('home-tr-desktop-top.png')),
    spacer(120),
    await sideBySide('REFERANS — Bağlantı Çizgili Hub Diyagramı', refPaths['ref-home-ecosystem.png'], 'CANLI SİTE — Çizgili Etkileşimli Merkez Diyagramı', LIVE('home-sec-ecosystem.png')),
    new Paragraph({ children: [new PageBreak()] }),

    await sideBySide('REFERANS — Koyu Kontrast Bölümü', refPaths['ref-home-darkband.png'], 'CANLI SİTE — Koyu Kontrast Bölümü (1440 px)', LIVE('home-sec-darkband.png')),
    spacer(120),
    await sideBySide('REFERANS — SSS ve Koyu Footer', refPaths['ref-home-faq-footer.png'], 'CANLI SİTE — SSS Akordeonu (1440 px)', LIVE('home-sec-faq.png')),
    spacer(120),
    await sideBySide('CANLI SİTE — İngilizce Ana Sayfa (/en/)', LIVE('home-en-desktop-top.png'), 'CANLI SİTE — Etkileşimli Kontrol Paneli (1440 px)', LIVE('home-sec-dashboard.png')),
    new Paragraph({ children: [new PageBreak()] }),

    await sideBySide('REFERANS — Ekosistem İç Sayfa', refPaths['ref-ecosystem.png'], 'CANLI SİTE — Asimetrik Ekosistem Sayfası (1440 px)', LIVE('ecosystem-desktop-top.png')),
    spacer(120),
    await sideBySide('REFERANS — Mağaza / Katalog İç Sayfa', refPaths['ref-shop.png'], 'CANLI SİTE — Asimetrik Mağaza & Sistem Özeti', LIVE('shop-desktop-top.png')),
    spacer(120),
    await sideBySide('REFERANS — Ev Güvenliği Detay (Yakın Çekim)', refPaths['ref-security-detail-zoom.png'], 'CANLI SİTE — Ev Güvenliği Detay (1440 px)', LIVE('scenario-desktop-top.png')),
    new Paragraph({ children: [new PageBreak()] }),

    heading2('2.1 Mobil Görünümler (390 px) — Tüm Ekranlar'),
    await sideBySide('REFERANS — Mobil Ekranlar (390 px)', refPaths['ref-mobile-screens.png'], 'CANLI SİTE — Mobil Ana Sayfa (390 px)', LIVE('home-tr-mobile-top.png'), 285, 240),
    spacer(110),
    await sideBySide('REFERANS — Mobil Detay Ekranı (Yakın Çekim)', refPaths['ref-mobile-detail-zoom.png'], 'CANLI SİTE — Mobil Ev Güvenliği Detay (390 px)', LIVE('scenario-mobile-top.png'), 230, 260),
    spacer(110),
    await sideBySide('CANLI SİTE — Mobil Açık Hamburger Menü (390 px)', LIVE('mobile-menu-open.png'), 'CANLI SİTE — Mobil Ekosistem (390 px)', LIVE('ecosystem-mobile-top.png'), 230, 260),
    new Paragraph({ children: [new PageBreak()] }),

    await sideBySide('CANLI SİTE — Mobil Mağaza (390 px)', LIVE('shop-mobile-top.png'), 'CANLI SİTE — Mobil İletişim Formu (390 px)', LIVE('contact-mobile-top.png'), 230, 255),
    spacer(110),
    await sideBySide('CANLI SİTE — İletişim Sayfası (1440 px)', LIVE('contact-desktop-top.png'), 'CANLI SİTE — Özel 404 Sayfası (1440 px)', LIVE('404-desktop.png'), 290, 195),
    spacer(110),
    await sideBySide('CANLI SİTE — Gizlilik Politikası (/gizlilik/)', LIVE('privacy-desktop-top.png'), 'CANLI SİTE — Kullanım Koşulları (/kullanim-kosullari/)', LIVE('terms-desktop-top.png'), 290, 195),
    new Paragraph({ children: [new PageBreak()] }),
  );

  // ==================== SECTION 3: LIGHTHOUSE RESULTS ====================
  children.push(
    heading1('3. Lighthouse Performans, Erişilebilirlik ve SEO Sonuçları'),
    para('Ölçümler canlı GitHub Pages adresi (https://muhammedcmn.github.io/synko-smart-home/) üzerinde Google Lighthouse CLI ile yapılmıştır. Mobil ve masaüstü skorların tamamı sınav barajlarının (Performans ≥ 80, Erişilebilirlik ≥ 90, SEO ≥ 90) çok üzerindedir.'),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          children: ['Profil', 'Performans', 'Erişilebilirlik', 'En İyi Uygulamalar', 'SEO'].map((h) =>
            new TableCell({
              borders: border(INK, 4),
              shading: { fill: INK, type: ShadingType.CLEAR },
              margins: { top: 75, bottom: 75, left: 95, right: 95 },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: h, font: FONT, bold: true, size: 18, color: 'FFFFFF' })] })],
            })
          ),
        }),
        ...[
          ['Mobil (Hedef ≥ 80 / 90 / 90)', '93 / 100', '100 / 100', '100 / 100', '100 / 100'],
          ['Masaüstü', '100 / 100', '100 / 100', '100 / 100', '100 / 100'],
        ].map((r) =>
          new TableRow({
            children: r.map((val, i) =>
              new TableCell({
                borders: border(),
                shading: i === 0 ? { fill: LIGHT_BG, type: ShadingType.CLEAR } : undefined,
                margins: { top: 75, bottom: 75, left: 95, right: 95 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: val, font: FONT, bold: i > 0, size: 19, color: INK })] })],
              })
            ),
          })
        ),
      ],
    }),
    spacer(120),
    await singleFigure('Lighthouse — Mobil Raporu (Performans: 93 · Erişilebilirlik: 100 · Best Practices: 100 · SEO: 100)', LIVE('lighthouse-mobile.png'), 525, 315),
    spacer(120),
    await singleFigure('Lighthouse — Masaüstü Raporu (Performans: 100 · Erişilebilirlik: 100 · Best Practices: 100 · SEO: 100)', LIVE('lighthouse-desktop.png'), 525, 315),
    new Paragraph({ children: [new PageBreak()] }),
  );

  // ==================== SECTION 4: AI TOOLS, SKILLS & SOURCES ====================
  children.push(
    heading1('4. Kullanılan Yapay Zekâ Araçları, Skills ve Kaynaklar'),
    heading2('4.1 Yapay Zekâ Araçları ve Skills'),
    bullet('Antigravity Agentic AI IDE', 'Astro 5 / Tailwind CSS v4 mimarisi, bileşen tabanlı kodlama, çift dilli (TR/EN) yönlendirme, GitHub Actions CI/CD yayını ve otomatik test betiklerinin hazırlanmasında kullanıldı.'),
    bullet('Impeccable Tasarım İlkeleri (.impeccable.md)', 'Jenerik yapay zekâ şablonlarından (AI slop, aşırı gradyan, kart içi kart yığını) kaçınmak ve SYNKO endüstriyel tasarım disiplinine sadık kalmak amacıyla proje tasarım bağlam dosyası olarak uygulandı.'),
    bullet('Nano Banana (image-generator)', 'Dieter Rams / Braun monokrom estetiğine uygun, telifsiz ve birbiriyle uyumlu 12 akıllı ev donanım ve mimari iç mekân görseli üretildi; sharp ile WebP formatına (3.4–58.9 KB) dönüştürüldü.'),
    bullet('Doğrulama ve Video Araçları', 'Google Lighthouse CLI, Chrome DevTools Protocol betikleri (390 px / 768 px / 1440 px taşma ve görsel kontrolü), Playwright Core ve FFmpeg (1080p HD tanıtım videosu kaydı).'),

    heading2('4.2 Görsel, Font ve Tasarım Kaynakları'),
    bullet('Referans UI/UX Çalışması', 'Yana Meshko — "SYNKO — Smart Home Website & Dashboard" (Behance, herkese açık): https://www.behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard'),
    bullet('Yazı Tipi (Font)', 'Montserrat (400 Regular, 500 Medium, 600 SemiBold) — @fontsource/montserrat paketi ile yerel barındırılır (SIL Open Font License).'),
    bullet('Rapor Yazı Tipi', 'Calibri (Microsoft Windows sistem yazı tipi — her bilgisayarda sorunsuz görüntülenir).'),
    bullet('Görseller ve İkonlar', 'Tüm ürün ve mimari görseller proje için özel üretilmiştir. SYNKO kırık-halka logosu, diyagram bağlantı çizgileri ve yön okları saf vektörel SVG / Unicode karakter olarak yazılmıştır.'),
    bullet('SEO ve GEO Dosyaları', 'robots.txt, sitemap-index.xml, sitemap.xml (14 TR/EN URL), Open Graph görseli (og-image.png), JSON-LD şemaları ve llms.txt.'),

    heading2('4.3 Sürüm Kontrolü, Canlı Yayın ve Paketleme'),
    para('Proje GitHub üzerinde herkese açık olarak barındırılmakta olup 27–28 Aralık tarihlerine yayılan 21+ anlamlı commit içermektedir. Her gönderimde GitHub Actions (.github/workflows/deploy.yml) üzerinden otomatik derlenip GitHub Pages üzerinde yayınlanmaktadır. Microsoft Teams teslimi için proje klasörü node_modules, dist, .astro ve yardımcı betikler hariç tutularak macOS/Windows uyumlu POSIX eğik çizgili (/) ZIP olarak sıkıştırılmış ve uzantısı yönerge gereği .pdf yapılmıştır (0 Türkçe karakter).'),
    spacer(100),
    para('Hazırlayan: Muhammed Enes ÇİMEN — 20251129026  |  Aralık 2026', { bold: true, size: 19, color: SUB, align: AlignmentType.RIGHT }),
  );

  const doc = new Document({
    creator: 'Muhammed Enes ÇİMEN',
    title: 'SYNKO Akıllı Ev — Web Tasarımının Temelleri Final Raporu',
    styles: {
      default: {
        document: { run: { font: FONT, size: 20, color: '26292E' } },
      },
    },
    sections: [
      {
        properties: {
          titlePage: true,
          page: { margin: { top: 820, bottom: 780, left: 860, right: 860 } },
        },
        headers: {
          first: new Header({ children: [] }),
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                spacing: { after: 80 },
                border: { bottom: { color: BORDER_COL, space: 4, style: BorderStyle.SINGLE, size: 4 } },
                children: [new TextRun({ text: 'SYNKO Akıllı Ev  ·  Web Tasarımının Temelleri Final Raporu  ·  20251129026', font: FONT, size: 16, color: SUB })],
              }),
            ],
          }),
        },
        footers: {
          first: new Footer({ children: [] }),
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 60 },
                border: { top: { color: BORDER_COL, space: 4, style: BorderStyle.SINGLE, size: 4 } },
                children: [
                  new TextRun({ text: 'Muhammed Enes ÇİMEN  —  Sayfa ', font: FONT, size: 16, color: SUB }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT, bold: true, size: 16, color: INK }),
                  new TextRun({ text: ' / ', font: FONT, size: 16, color: SUB }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, bold: true, size: 16, color: INK }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(OUT_PATH, buffer);
  console.log(`OK -> ${OUT_PATH} (${(buffer.length / (1024 * 1024)).toFixed(2)} MB)`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
