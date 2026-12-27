/**
 * Generates deliverables/OgrenciNo-Ad_Soyad-WEB-FINAL.docx with all mandatory rubric sections:
 * - Cover page with clear placeholders (student no, name, phone, portrait photo box)
 * - Live URL, GitHub repo URL, YouTube placeholder, Behance reference attribution
 * - Design System (exact HEX palette, Montserrat 8-tier scale, 12-col grid, i18n routes, SEO/GEO)
 * - Side-by-side Reference Design vs Live Site screenshots (Desktop 1440px & Mobile 390px)
 * - Lighthouse Mobile & Desktop score summary + report screenshots
 * - AI tools & skills list + Visual/font sources
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';

const OUT_PATH = path.resolve('deliverables/OgrenciNo-Ad_Soyad-WEB-FINAL.docx');
const LIVE = (f) => path.resolve('docs/screenshots/live', f);
const REF = (f) => path.resolve('docs/screenshots/reference', f);

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

async function loadImageRun(filePath, targetWidth) {
  const meta = await sharp(filePath).metadata();
  const w = Math.min(targetWidth, meta.width || targetWidth);
  const buf = await sharp(filePath)
    .resize({ width: w, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
  const resizedMeta = await sharp(buf).metadata();
  const aspect = (resizedMeta.height || 1) / (resizedMeta.width || 1);
  return new ImageRun({
    type: 'jpg',
    data: buf,
    transformation: {
      width: targetWidth,
      height: Math.round(targetWidth * aspect),
    },
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 140 },
    border: { bottom: { color: '161616', space: 4, style: BorderStyle.SINGLE, size: 12 } },
    children: [new TextRun({ text, font: 'Montserrat', bold: true, size: 30, color: '161616' })],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 80 },
    children: [new TextRun({ text, font: 'Montserrat', bold: true, size: 22, color: '161616' })],
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 100 },
    alignment: opts.align,
    children: [
      new TextRun({
        text,
        font: 'Montserrat',
        size: opts.size || 20,
        bold: opts.bold || false,
        color: opts.color || '333538',
      }),
    ],
  });
}

function bullet(label, text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [
      new TextRun({ text: `${label}: `, font: 'Montserrat', bold: true, size: 19, color: '161616' }),
      new TextRun({ text, font: 'Montserrat', size: 19, color: '333538' }),
    ],
  });
}

function linkRow(label, url, isPlaceholder = false) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: 30, type: WidthType.PERCENTAGE },
        shading: { fill: 'F3F4F5', type: ShadingType.CLEAR },
        margins: { top: 90, bottom: 90, left: 120, right: 120 },
        children: [p(label, { bold: true, size: 19, color: '161616' })],
      }),
      new TableCell({
        width: { size: 70, type: WidthType.PERCENTAGE },
        margins: { top: 90, bottom: 90, left: 120, right: 120 },
        children: [
          new Paragraph({
            spacing: { after: 0 },
            children: isPlaceholder
              ? [new TextRun({ text: url, font: 'Montserrat', bold: true, size: 19, color: '9E1C1C' })]
              : [
                  new ExternalHyperlink({
                    link: url,
                    children: [
                      new TextRun({
                        text: url,
                        font: 'Montserrat',
                        size: 18,
                        color: '161616',
                        underline: {},
                      }),
                    ],
                  }),
                ],
          }),
        ],
      }),
    ],
  });
}

function cellBorder(color = 'BFC1C3') {
  const b = { style: BorderStyle.SINGLE, size: 4, color };
  return { top: b, bottom: b, left: b, right: b };
}

async function sideBySideTable(leftTitle, leftPath, rightTitle, rightPath, imgWidth = 285) {
  const leftImg = await loadImageRun(leftPath, imgWidth);
  const rightImg = await loadImageRun(rightPath, imgWidth);
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: cellBorder(),
            shading: { fill: '161616', type: ShadingType.CLEAR },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: leftTitle, font: 'Montserrat', bold: true, size: 16, color: 'FFFFFF' })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: cellBorder(),
            shading: { fill: '161616', type: ShadingType.CLEAR },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: rightTitle, font: 'Montserrat', bold: true, size: 16, color: 'FFFFFF' })],
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: cellBorder(),
            margins: { top: 80, bottom: 80, left: 80, right: 80 },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [leftImg] })],
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: cellBorder(),
            margins: { top: 80, bottom: 80, left: 80, right: 80 },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [rightImg] })],
          }),
        ],
      }),
    ],
  });
}

async function singleFigure(title, filePath, imgWidth = 540) {
  const img = await loadImageRun(filePath, imgWidth);
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorder(),
            shading: { fill: 'F3F4F5', type: ShadingType.CLEAR },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            children: [p(title, { bold: true, size: 17, color: '161616' })],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorder(),
            margins: { top: 80, bottom: 80, left: 80, right: 80 },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [img] })],
          }),
        ],
      }),
    ],
  });
}

async function build() {
  const children = [];

  // ============ COVER PAGE ============
  children.push(
    new Paragraph({ spacing: { before: 400, after: 120 }, children: [new TextRun({ text: 'WEB TASARIMININ TEMELLERİ · FİNAL PROJESİ', font: 'Montserrat', bold: true, size: 22, color: '595C60' })] }),
    new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'SYNKO', font: 'Montserrat', bold: true, size: 96, color: '161616' })] }),
    new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: 'Akıllı Ev Ekosistemi — Çift Dilli (TR / EN) Canlı Web Uygulaması', font: 'Montserrat', size: 28, color: '161616' })] }),
    new Paragraph({
      spacing: { after: 400 },
      border: { bottom: { color: '161616', space: 6, style: BorderStyle.SINGLE, size: 18 } },
      children: [new TextRun({ text: 'Arayüz Tasarımından Canlı Web Sitesine Uygulama Raporu', font: 'Montserrat', size: 20, color: '595C60' })],
    }),
  );

  // Student info + Portrait photo box
  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 68, type: WidthType.PERCENTAGE },
              borders: cellBorder('161616'),
              margins: { top: 140, bottom: 140, left: 160, right: 160 },
              children: [
                p('ÖĞRENCİ BİLGİLERİ (Teslim Öncesi Doldurunuz)', { bold: true, size: 17, color: '595C60' }),
                p('Öğrenci No: [ÖĞRENCİ NO]', { bold: true, size: 21, color: '9E1C1C' }),
                p('Ad Soyad: [AD SOYAD]', { bold: true, size: 21, color: '9E1C1C' }),
                p('Cep Telefonu: [CEP TELEFONU]', { bold: true, size: 21, color: '9E1C1C' }),
                p('Proje Konusu: Akıllı Ev (Öğrenci no son hanesi çift: 0-2-4-6-8)', { size: 19, color: '161616' }),
                p('Teslim Tarihi: 29.12.2026', { size: 19, color: '161616' }),
              ],
            }),
            new TableCell({
              width: { size: 32, type: WidthType.PERCENTAGE },
              borders: cellBorder('161616'),
              shading: { fill: 'F3F4F5', type: ShadingType.CLEAR },
              margins: { top: 360, bottom: 360, left: 120, right: 120 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: '[VESİKALIK\nFOTOĞRAF\nEKLEYİNİZ]', font: 'Montserrat', bold: true, size: 18, color: '9E1C1C' })],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    new Paragraph({ spacing: { before: 300, after: 120 }, children: [new TextRun({ text: 'PROJE BAĞLANTILARI', font: 'Montserrat', bold: true, size: 18, color: '161616' })] }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        linkRow('Canlı Web Sitesi (URL)', 'https://muhammedcmn.github.io/synko-smart-home/'),
        linkRow('GitHub Deposu (Public)', 'https://github.com/muhammedcmn/synko-smart-home'),
        linkRow('YouTube Tanıtım Videosu', '[YOUTUBE VİDEO LİNKİNİ BURAYA EKLEYİN — 3-5 dk]', true),
        linkRow('Referans Tasarım (Behance)', 'https://www.behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard'),
        linkRow('Referans Tasarımcı', 'Yana Meshko (Ücretsiz herkese açık Behance UX/UI çalışması)', true),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  );

  // ============ SECTION 1: PROJECT & STYLE GUIDE ============
  children.push(
    h1('1. Proje Özeti ve Stil Rehberi'),
    p(
      'Grafik Animasyon 1 dersi alınmadığı için yönerge doğrultusunda Behance üzerinde herkese açık olarak paylaşılan "SYNKO — Smart Home Website & Dashboard" (Tasarımcı: Yana Meshko) arayüz tasarımı referans alınmıştır. Tasarımın monokrom İsviçre endüstriyel minimalizmi, tipografik hiyerarşisi, renk kodları, 12 kolonlu masaüstü grid yapısı ve 390 px mobil düzeni Astro 5 ve Tailwind CSS v4 ile birebir koda aktarılmıştır.'
    ),
    h2('1.1 Renk Paleti (src/styles/tokens.css)'),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: ['Token Adı', 'HEX Kodu', 'Kullanım Alanı', 'Kontrast / Not'].map((h) =>
            new TableCell({
              borders: cellBorder(),
              shading: { fill: '161616', type: ShadingType.CLEAR },
              margins: { top: 60, bottom: 60, left: 100, right: 100 },
              children: [p(h, { bold: true, size: 17, color: 'FFFFFF' })],
            })
          ),
        }),
        ...[
          ['--color-ink', '#161616', 'Ana metin ve koyu blok yüzeyleri', '18.2:1 (#FFFFFF üzerinde)'],
          ['--color-muted-on-dark', '#8A8D90', 'Koyu yüzey (#161616) ikincil metin', '5.5:1 (WCAG AA geçer)'],
          ['--color-muted-on-light', '#595C60', 'Açık yüzey ikincil metin', '6.7:1 (WCAG AA uyarlama)'],
          ['--color-border', '#BFC1C3', 'Çizgiler ve ayırıcılar', 'Referans stil rehberi'],
          ['--color-surface', '#FFFFFF', 'Ana sayfa zemini ve koyu zemin metin', 'Ana açık yüzey'],
          ['--color-surface-subtle', '#F3F4F5', 'Ürün görsel çerçeveleri ve kartlar', 'Stüdyo arka plan tonu'],
        ].map((row) =>
          new TableRow({
            children: row.map((val, i) =>
              new TableCell({
                borders: cellBorder(),
                margins: { top: 55, bottom: 55, left: 100, right: 100 },
                children: [p(val, { size: 17, bold: i === 1, color: '161616' })],
              })
            ),
          })
        ),
      ],
    }),
    h2('1.2 Tipografi (Montserrat — @fontsource/montserrat)'),
    bullet('H1 Display Wordmark (SYNKO)', 'Medium 500 · clamp(4.15rem, 13.7vw, 16.4375rem) (1920px’de 263px) · satır aralığı 0.88'),
    bullet('H2 Ana Başlık', 'Medium 500 · clamp(2rem, 4.86vw, 4.375rem) (70px) · satır aralığı 1.05'),
    bullet('H3 Bölüm Başlığı', 'Medium 500 · clamp(1.625rem, 3.47vw, 3.125rem) (50px) · harf aralığı -0.04em'),
    bullet('H4 / Kart Başlığı', 'Medium 500 (20px) / SemiBold 600 (16px)'),
    bullet('Body / Menu / Label', 'Regular 400 (16px) / Medium 500 (16px) / Medium 500 (12px uppercase)'),
    h2('1.3 Sayfa Haritası (Türkçe ↔ İngilizce Sayfa İçi Dil Değiştirme)'),
    bullet('Ana Sayfa', '/ ↔ /en/'),
    bullet('Ekosistem', '/ekosistem/ ↔ /en/ecosystem/'),
    bullet('Mağaza (8 ürün + filtre/sıralama + bütçe hesaplayıcı)', '/magaza/ ↔ /en/shop/'),
    bullet('Ev Güvenliği Senaryo Detayı', '/senaryolar/ev-guvenligi/ ↔ /en/scenarios/home-security/'),
    bullet('İletişim (doğrulamalı form + pasif buton örneği)', '/iletisim/ ↔ /en/contact/'),
    bullet('Özel 404 Sayfası', '/404.html (otomatik dil algılama + TR/EN geçiş)'),
    new Paragraph({ children: [new PageBreak()] }),
  );

  // ============ SECTION 2: SIDE-BY-SIDE COMPARISONS ============
  children.push(
    h1('2. Referans Tasarım ve Canlı Site Karşılaştırması (Yan Yana)'),
    p('Aşağıdaki tablolarda Behance referans ekranları (sol) ile canlı yayınlanan SYNKO web sitesi ekran görüntüleri (sağ) masaüstü (1440 px) ve mobil (390 px) çözünürlüklerde yan yana sunulmuştur.'),
    await singleFigure('Referans Stil Rehberi — Montserrat Tipografi Ölçeği ve HEX Renk Kodları (Yana Meshko)', REF('ref-styleguide.png'), 500),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('REFERANS — Ana Sayfa Hero (Masaüstü)', REF('ref-home-hero.png'), 'CANLI SİTE — Ana Sayfa Hero (1440 px, TR)', LIVE('home-tr-desktop-top.png')),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('REFERANS — Ekosistem Diyagramı (Ana Sayfa)', REF('ref-home-ecosystem.png'), 'CANLI SİTE — Etkileşimli Merkez Diyagramı (1440 px)', LIVE('home-sec-ecosystem.png')),
    new Paragraph({ children: [new PageBreak()] }),
    await sideBySideTable('REFERANS — Koyu Kontrast Bölümü', REF('ref-home-darkband.png'), 'CANLI SİTE — Koyu Kontrast Bölümü (1440 px)', LIVE('home-sec-darkband.png')),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('REFERANS — SSS ve Koyu Footer', REF('ref-home-faq-footer.png'), 'CANLI SİTE — SSS Akordeonu (1440 px)', LIVE('home-sec-faq.png')),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('CANLI SİTE — İngilizce Ana Sayfa (/en/)', LIVE('home-en-desktop-top.png'), 'CANLI SİTE — Etkileşimli Kontrol Paneli (1440 px)', LIVE('home-sec-dashboard.png')),
    new Paragraph({ children: [new PageBreak()] }),
    await sideBySideTable('REFERANS — Ekosistem İç Sayfa', REF('ref-ecosystem.png'), 'CANLI SİTE — Ekosistem İç Sayfa (1440 px)', LIVE('ecosystem-desktop-top.png')),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('REFERANS — Mağaza / Katalog İç Sayfa', REF('ref-shop.png'), 'CANLI SİTE — Mağaza & Sistem Özeti (1440 px)', LIVE('shop-desktop-top.png')),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('REFERANS — Grid ve Detay Sayfası', REF('ref-grid-detail.png'), 'CANLI SİTE — Ev Güvenliği Detay (1440 px)', LIVE('scenario-desktop-top.png')),
    new Paragraph({ children: [new PageBreak()] }),
    h2('2.1 Mobil Görünümler (390 px) — Yan Yana Karşılaştırma'),
    await sideBySideTable('REFERANS — Mobil Ekranlar (390 px)', REF('ref-mobile-screens.png'), 'CANLI SİTE — Mobil Ana Sayfa (390 px)', LIVE('home-tr-mobile-top.png'), 260),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('CANLI SİTE — Mobil Açık Hamburger Menü (390 px)', LIVE('mobile-menu-open.png'), 'CANLI SİTE — Mobil Detay Sayfası (390 px)', LIVE('scenario-mobile-top.png'), 240),
    new Paragraph({ spacing: { after: 140 } }),
    await sideBySideTable('CANLI SİTE — İletişim Sayfası (1440 px)', LIVE('contact-desktop-top.png'), 'CANLI SİTE — Özel 404 Sayfası (1440 px)', LIVE('404-desktop.png')),
    new Paragraph({ children: [new PageBreak()] }),
  );

  // ============ SECTION 3: LIGHTHOUSE & AUDIT ============
  children.push(
    h1('3. Lighthouse Performans, Erişilebilirlik ve SEO Sonuçları'),
    p('Testler doğrudan canlı GitHub Pages adresi (https://muhammedcmn.github.io/synko-smart-home/) üzerinde Google Lighthouse CLI ile gerçekleştirilmiştir. Tüm puanlar sınav hedeflerinin (Mobil Performans ≥ 80, Erişilebilirlik ≥ 90, SEO ≥ 90) çok üzerindedir.'),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: ['Profil', 'Performans', 'Erişilebilirlik', 'En İyi Uygulamalar', 'SEO'].map((h) =>
            new TableCell({
              borders: cellBorder(),
              shading: { fill: '161616', type: ShadingType.CLEAR },
              margins: { top: 70, bottom: 70, left: 100, right: 100 },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: h, font: 'Montserrat', bold: true, size: 17, color: 'FFFFFF' })] })],
            })
          ),
        }),
        ...[['Mobil (Hedef ≥80/90/90)', '93 / 100', '100 / 100', '100 / 100', '100 / 100'], ['Masaüstü', '100 / 100', '100 / 100', '100 / 100', '100 / 100']].map((r) =>
          new TableRow({
            children: r.map((v, i) =>
              new TableCell({
                borders: cellBorder(),
                shading: i === 0 ? { fill: 'F3F4F5', type: ShadingType.CLEAR } : undefined,
                margins: { top: 70, bottom: 70, left: 100, right: 100 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: v, font: 'Montserrat', bold: i > 0, size: 18, color: '161616' })] })],
              })
            ),
          })
        ),
      ],
    }),
    new Paragraph({ spacing: { after: 120 } }),
    await singleFigure('Lighthouse — Mobil Raporu (Performans 93 · Erişilebilirlik 100 · Best Practices 100 · SEO 100)', LIVE('lighthouse-mobile.png'), 500),
    new Paragraph({ spacing: { after: 120 } }),
    await singleFigure('Lighthouse — Masaüstü Raporu (Performans 100 · Erişilebilirlik 100 · Best Practices 100 · SEO 100)', LIVE('lighthouse-desktop.png'), 500),
    new Paragraph({ children: [new PageBreak()] }),
  );

  // ============ SECTION 4: AI TOOLS, SKILLS & SOURCES ============
  children.push(
    h1('4. Kullanılan Yapay Zekâ Araçları, Skills ve Kaynaklar'),
    h2('4.1 Yapay Zekâ Araçları ve Skills'),
    bullet('Antigravity Agentic AI IDE', 'Proje mimarisi, Astro/Tailwind bileşen geliştirme, i18n yönlendirme, GitHub Actions CI/CD kurulumu ve otomatik test süreçlerinde kullanıldı.'),
    bullet('Impeccable Tasarım İlkeleri (.impeccable.md)', 'Jenerik yapay zekâ şablonlarından (AI slop, aşırı gradyan, yuvarlak kart yığını) kaçınmak ve SYNKO endüstriyel tasarım disiplinine sadık kalmak için proje bağlam dosyası oluşturularak uygulandı.'),
    bullet('Nano Banana (image-generator)', 'Dieter Rams / Braun monokrom endüstriyel estetiğine uygun, telifsiz ve birbiriyle uyumlu 12 akıllı ev donanım ve mimari iç mekân görseli üretildi; sharp ile WebP formatına (3.4–58.9 KB) dönüştürüldü.'),
    bullet('Otomasyon ve Doğrulama Araçları', 'Google Lighthouse CLI (mobil & masaüstü performans/erişilebilirlik/SEO denetimi) ve Chrome DevTools Protocol betikleri (390 px, 768 px, 1440 px yatay taşma ve görsel bütünlük kontrolü).'),
    h2('4.2 Görsel, Font ve Tasarım Kaynakları'),
    bullet('Referans UI/UX Tasarımı', 'Yana Meshko — "SYNKO — Smart Home Website & Dashboard" (Behance): https://www.behance.net/gallery/259161539/SYNKO-Smart-Home-Website-Dashboard'),
    bullet('Yazı Tipi (Font)', 'Montserrat (400 Regular, 500 Medium, 600 SemiBold) — @fontsource/montserrat paketi ile yerel olarak barındırılmaktadır (Lisans: SIL Open Font License).'),
    bullet('Görseller ve İkonlar', 'Tüm ürün/mimari fotoğrafları proje için özel üretilmiş ve WebP formatında optimize edilmiştir. SYNKO kırık-halka logosu ve yön okları saf SVG/Unicode olarak yazılmıştır.'),
    bullet('SEO / GEO Dosyaları', 'robots.txt, sitemap-index.xml, sitemap.xml, Open Graph paylaşım görseli (og-image.png), JSON-LD şemaları ve yapay zekâ arama motorları için llms.txt.'),
    h2('4.3 Sürüm Kontrolü ve Canlı Yayın'),
    p('Proje GitHub üzerinde herkese açık olarak barındırılmakta olup 14 anlamlı commit içermektedir. Her gönderimde GitHub Actions (.github/workflows/deploy.yml) üzerinden otomatik derlenerek GitHub Pages üzerinde yayınlanmaktadır.'),
    p('Not: Bu rapordaki tüm kod kararları, stil rehberi tokenları ve performans optimizasyonları YouTube tanıtım videosunda öğrenci tarafından açıklanabilir yapıdadır.', { color: '595C60', size: 18 }),
  );

  const doc = new Document({
    styles: { default: { document: { run: { font: 'Montserrat', size: 20 } } } },
    sections: [{ children }],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(OUT_PATH, buffer);
  console.log(`Generated ${OUT_PATH} (${(buffer.length / (1024 * 1024)).toFixed(2)} MB)`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
