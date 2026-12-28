import type { Lang } from '../utils/i18n';
import heroHub from '../assets/images/hero-hub.webp';
import hubIsometric from '../assets/images/hub-isometric.webp';
import livingRoom from '../assets/images/living-room.webp';
import dashboardTablet from '../assets/images/dashboard-tablet.webp';
import rotaryDimmer from '../assets/images/rotary-dimmer.webp';
import bedroomMinimal from '../assets/images/bedroom-minimal.webp';
import ecosystemBar from '../assets/images/ecosystem-bar.webp';
import prodThermostat from '../assets/images/prod-thermostat.webp';
import prodCamera from '../assets/images/prod-camera.webp';
import prodLock from '../assets/images/prod-lock.webp';
import prodSensor from '../assets/images/prod-sensor.webp';
import prodSmoke from '../assets/images/prod-smoke.webp';
import editorialPortrait from '../assets/images/editorial-portrait.webp';

export type ProductCategory = 'hub' | 'sensors' | 'climate' | 'security';

export interface ProductItem {
  id: string;
  sku: string;
  category: ProductCategory;
  price: number;
  featuredOrder: number;
  image: ImageMetadata;
  name: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  categoryLabel: Record<Lang, string>;
  specs: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'synko-hub',
    sku: 'SNK-HB-01',
    category: 'hub',
    price: 249,
    featuredOrder: 1,
    image: heroHub,
    name: { tr: 'SYNKO HUB', en: 'SYNKO HUB' },
    subtitle: {
      tr: 'Merkezi Akıllı Kontrol Paneli',
      en: 'Central Smart Control Hub',
    },
    categoryLabel: { tr: 'Merkez', en: 'Hub' },
    specs: {
      tr: 'Matter · Thread · Zigbee 3.0 · Çift alüminyum döner kadran · Çevrimdışı yerel işlem',
      en: 'Matter · Thread · Zigbee 3.0 · Dual aluminum rotary dials · Local offline processing',
    },
    alt: {
      tr: 'SYNKO HUB mat beyaz ve fırçalanmış alüminyum çift kadranlı akıllı ev kontrol merkezi',
      en: 'SYNKO HUB matte-white and brushed-aluminum dual-dial smart home control hub',
    },
  },
  {
    id: 'motion-sensor',
    sku: 'SNK-SN-02',
    category: 'sensors',
    price: 49,
    featuredOrder: 2,
    image: prodSensor,
    name: { tr: 'Hareket Sensörü', en: 'Motion Sensor' },
    subtitle: {
      tr: 'Geniş Açılı PIR Varlık Algılama',
      en: 'Wide-Angle PIR Presence Detection',
    },
    categoryLabel: { tr: 'Sensörler', en: 'Sensors' },
    specs: {
      tr: '120° algılama · 8 m menzil · 3 yıl pil ömrü · Ortam ışığı ölçümü',
      en: '120° detection · 8 m range · 3-year battery life · Ambient lux metering',
    },
    alt: {
      tr: 'Kompakt kare mat beyaz SYNKO kablosuz hareket sensörü',
      en: 'Compact square matte-white SYNKO wireless motion sensor',
    },
  },
  {
    id: 'smoke-detector',
    sku: 'SNK-SN-03',
    category: 'sensors',
    price: 79,
    featuredOrder: 3,
    image: prodSmoke,
    name: { tr: 'Duman Dedektörü', en: 'Smoke Detector' },
    subtitle: {
      tr: 'Optik Duman & Sıcaklık Uyarısı',
      en: 'Optical Smoke & Heat Alarm',
    },
    categoryLabel: { tr: 'Sensörler', en: 'Sensors' },
    specs: {
      tr: '85 dB siren · Çift spektrum optik sensör · Anlık mobil ve hub bildirimi',
      en: '85 dB siren · Dual-spectrum optical chamber · Instant mobile and hub alert',
    },
    alt: {
      tr: 'Tavan tipi dairesel mat beyaz mikro delikli SYNKO duman dedektörü',
      en: 'Ceiling-mounted circular matte-white micro-perforated SYNKO smoke detector',
    },
  },
  {
    id: 'smart-thermostat',
    sku: 'SNK-CL-04',
    category: 'climate',
    price: 169,
    featuredOrder: 4,
    image: prodThermostat,
    name: { tr: 'Akıllı Termostat', en: 'Smart Thermostat' },
    subtitle: {
      tr: 'Hassas Oda İklim Kontrolü',
      en: 'Precision Room Climate Control',
    },
    categoryLabel: { tr: 'İklim', en: 'Climate' },
    specs: {
      tr: '±0.1°C doğruluk · Nem sensörü · Yerden ısıtma ve kombi uyumlu',
      en: '±0.1°C precision · Humidity sensor · Underfloor heating & boiler ready',
    },
    alt: {
      tr: '22 derece göstergeli dairesel mat beyaz ve alüminyum SYNKO akıllı termostat',
      en: 'Circular matte-white and aluminum SYNKO smart thermostat showing 22 degrees',
    },
  },
  {
    id: 'climate-bar',
    sku: 'SNK-CL-05',
    category: 'climate',
    price: 199,
    featuredOrder: 5,
    image: ecosystemBar,
    name: { tr: 'İklim Kontrol Modülü', en: 'Climate Control Bar' },
    subtitle: {
      tr: 'Çoklu Bölge Duvar Kontrolcüsü',
      en: 'Multi-Zone Wall Controller',
    },
    categoryLabel: { tr: 'İklim', en: 'Climate' },
    specs: {
      tr: '4 bağımsız iklim bölgesi · Eloksallı alüminyum gövde · Sessiz HVAC yönetimi',
      en: '4 independent climate zones · Anodized aluminum chassis · Quiet HVAC control',
    },
    alt: {
      tr: 'İki paralel fırçalanmış alüminyum SYNKO çok bölgeli duvar kontrol çubuğu',
      en: 'Two parallel brushed-aluminum SYNKO multi-zone wall controller bars',
    },
  },
  {
    id: 'security-camera',
    sku: 'SNK-SC-06',
    category: 'security',
    price: 149,
    featuredOrder: 6,
    image: prodCamera,
    name: { tr: 'Güvenlik Kamerası', en: 'Security Camera' },
    subtitle: {
      tr: '4K İç Mekân Gizlilik Odaklı Kamera',
      en: '4K Indoor Privacy-First Camera',
    },
    categoryLabel: { tr: 'Güvenlik', en: 'Security' },
    specs: {
      tr: '4K HDR · Yerel şifreli kayıt · Mekanik gizlilik kapağı · Gece görüşü',
      en: '4K HDR · Local encrypted storage · Mechanical privacy shutter · Night vision',
    },
    alt: {
      tr: 'Mat beyaz gövdeli ve siyah lensli SYNKO iç mekân güvenlik kamerası',
      en: 'Matte-white SYNKO indoor security camera with obsidian glass lens',
    },
  },
  {
    id: 'smart-lock',
    sku: 'SNK-SC-07',
    category: 'security',
    price: 229,
    featuredOrder: 7,
    image: prodLock,
    name: { tr: 'Akıllı Kapı Kilidi', en: 'Smart Lock' },
    subtitle: {
      tr: 'Parmak İzi ve NFC Erişim Kilidi',
      en: 'Fingerprint & NFC Access Lock',
    },
    categoryLabel: { tr: 'Güvenlik', en: 'Security' },
    specs: {
      tr: '0.3 sn biyometrik okuma · AES-256 şifreleme · Otomatik kilitleme ve misafir PIN',
      en: '0.3s biometric unlock · AES-256 encryption · Auto-lock & temporary guest PIN',
    },
    alt: {
      tr: 'Fırçalanmış gümüş kollu ve parmak izi okuyuculu SYNKO akıllı kapı kilidi',
      en: 'Brushed-silver SYNKO smart door lock handle with fingerprint recess',
    },
  },
  {
    id: 'scene-button',
    sku: 'SNK-HB-08',
    category: 'hub',
    price: 59,
    featuredOrder: 8,
    image: rotaryDimmer,
    name: { tr: 'Sahne Düğmesi', en: 'Scene Button' },
    subtitle: {
      tr: 'Kablosuz Döner Dimmer & Tetikleyici',
      en: 'Wireless Rotary Dimmer & Trigger',
    },
    categoryLabel: { tr: 'Merkez', en: 'Hub' },
    specs: {
      tr: 'Tek/çift/uzun basış · Kademesiz parlaklık ayarı · Manyetik duvar plakası',
      en: 'Single/double/long press · Stepless dimming · Magnetic wall mount plate',
    },
    alt: {
      tr: 'Elde tutulan kare mat beyaz gövdeli ve metal kadranlı SYNKO sahne düğmesi',
      en: 'Square matte-white SYNKO wireless rotary scene button held in hand',
    },
  },
];

export interface ScenarioSpecRow {
  label: Record<Lang, string>;
  value: Record<Lang, string>;
}

export interface RoomPreset {
  id: 'living' | 'bedroom' | 'kitchen';
  label: Record<Lang, string>;
  temp: number;
  light: number;
  power: number;
  devicesOnline: number;
  lockStatus: Record<Lang, string>;
}

export const ROOM_PRESETS: RoomPreset[] = [
  {
    id: 'living',
    label: { tr: 'Salon', en: 'Living Room' },
    temp: 22,
    light: 68,
    power: 1.2,
    devicesOnline: 8,
    lockStatus: { tr: 'Kilitli', en: 'Locked' },
  },
  {
    id: 'bedroom',
    label: { tr: 'Yatak Odası', en: 'Bedroom' },
    temp: 20,
    light: 35,
    power: 0.4,
    devicesOnline: 5,
    lockStatus: { tr: 'Kapalı', en: 'Closed' },
  },
  {
    id: 'kitchen',
    label: { tr: 'Mutfak', en: 'Kitchen' },
    temp: 21,
    light: 85,
    power: 1.8,
    devicesOnline: 6,
    lockStatus: { tr: 'Sensör Aktif', en: 'Armed' },
  },
];

export interface SceneMode {
  id: 'morning' | 'cinema' | 'night' | 'away';
  label: Record<Lang, string>;
  tempOffset: number;
  light: number;
  power: number;
  summary: Record<Lang, string>;
}

export const SCENE_MODES: SceneMode[] = [
  {
    id: 'morning',
    label: { tr: 'Sabah', en: 'Morning' },
    tempOffset: 0,
    light: 85,
    power: 1.4,
    summary: {
      tr: 'Gün ışığı perdeleri açık, ısıtma 22°C konfor modunda, güvenlik pasif.',
      en: 'Daylight blinds open, heating at 22°C comfort, indoor security disarmed.',
    },
  },
  {
    id: 'cinema',
    label: { tr: 'Sinema', en: 'Cinema' },
    tempOffset: -1,
    light: 18,
    power: 0.9,
    summary: {
      tr: 'Ortam aydınlatması %18 seviyesinde, dış panjurlar kapalı, sessiz mod aktif.',
      en: 'Ambient lighting dimmed to 18%, exterior shades closed, quiet mode active.',
    },
  },
  {
    id: 'night',
    label: { tr: 'Gece', en: 'Night' },
    tempOffset: -2,
    light: 5,
    power: 0.5,
    summary: {
      tr: 'Tüm kapılar kilitli, çevre hareket sensörleri devrede, gece lambaları düşük.',
      en: 'All doors locked, perimeter motion sensors armed, path lighting minimal.',
    },
  },
  {
    id: 'away',
    label: { tr: 'Dışarıda', en: 'Away' },
    tempOffset: -3,
    light: 0,
    power: 0.3,
    summary: {
      tr: 'Tasarruf iklimlendirmesi açık, 4K kamera ve alarm sistemi tam korumada.',
      en: 'Eco setback climate active, 4K camera and alarm system fully armed.',
    },
  },
];

export interface HubSubsystem {
  id: 'lighting' | 'security' | 'climate' | 'automation';
  label: Record<Lang, string>;
  short: Record<Lang, string>;
  detail: Record<Lang, string>;
  metric: Record<Lang, string>;
}

export const HUB_SUBSYSTEMS: HubSubsystem[] = [
  {
    id: 'lighting',
    label: { tr: 'Aydınlatma', en: 'Lighting' },
    short: {
      tr: 'Hassas ışık ve parlaklık kontrolü.',
      en: 'Precise lighting and dimming control.',
    },
    detail: {
      tr: 'Gün ışığı döngüsüne uyum sağlayan kademesiz dimmer profilleri ile her odada göz yormayan mimari aydınlatma oluşturun.',
      en: 'Create glare-free architectural lighting in every room with stepless dimming profiles synchronized to natural daylight.',
    },
    metric: { tr: '68% Aktif Seviye', en: '68% Active Level' },
  },
  {
    id: 'security',
    label: { tr: 'Güvenlik', en: 'Security' },
    short: {
      tr: 'Kesintisiz ev izleme ve koruma.',
      en: 'Continuous home monitoring and protection.',
    },
    detail: {
      tr: 'Yerel depolamalı 4K kamera, akıllı kilit ve duman/hareket sensörleri tek merkezden bulut bağımlılığı olmadan çalışır.',
      en: 'Local-storage 4K camera, smart lock, and smoke/motion sensors operate from one hub without cloud dependency.',
    },
    metric: { tr: 'AES-256 Yerel', en: 'AES-256 Local' },
  },
  {
    id: 'climate',
    label: { tr: 'İklimlendirme', en: 'Climate' },
    short: {
      tr: 'Sıcaklık ve enerji dengesi yönetimi.',
      en: 'Temperature and energy balance management.',
    },
    detail: {
      tr: 'Oda bazlı ±0.1°C hassasiyetli ısı kontrolü, pencere açıldığında ısıtmayı otomatik durdurarak %24’e varan tasarruf sağlar.',
      en: 'Room-level ±0.1°C climate regulation pauses HVAC when windows open, cutting heating energy waste by up to 24%.',
    },
    metric: { tr: '22°C Hedef', en: '22°C Target' },
  },
  {
    id: 'automation',
    label: { tr: 'Otomasyon', en: 'Automation' },
    short: {
      tr: 'Günlük rutinler için akıllı senaryolar.',
      en: 'Automated routines for everyday living.',
    },
    detail: {
      tr: 'Sabah uyanıştan gece güvenliğine kadar birden fazla cihazı tek dokunuşla veya zaman/varlık tetikleyicisiyle çalıştırın.',
      en: 'Trigger lighting, blinds, climate, and locks together with one tap, time schedules, or presence detection.',
    },
    metric: { tr: '12 Hazır Sahne', en: '12 Ready Scenes' },
  },
];

export const SHARED_IMAGES = {
  heroHub,
  hubIsometric,
  livingRoom,
  dashboardTablet,
  rotaryDimmer,
  bedroomMinimal,
  ecosystemBar,
  prodThermostat,
  prodCamera,
  prodLock,
  prodSensor,
  prodSmoke,
  editorialPortrait,
};
