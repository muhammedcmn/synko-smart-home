export type Lang = 'tr' | 'en';

export type RouteKey = 'home' | 'ecosystem' | 'shop' | 'scenarioSecurity' | 'contact' | 'privacy' | 'terms';

export const ROUTE_MAP: Record<RouteKey, Record<Lang, string>> = {
  home: {
    tr: '/',
    en: '/en/',
  },
  ecosystem: {
    tr: '/ekosistem/',
    en: '/en/ecosystem/',
  },
  shop: {
    tr: '/magaza/',
    en: '/en/shop/',
  },
  scenarioSecurity: {
    tr: '/senaryolar/ev-guvenligi/',
    en: '/en/scenarios/home-security/',
  },
  contact: {
    tr: '/iletisim/',
    en: '/en/contact/',
  },
  privacy: {
    tr: '/gizlilik/',
    en: '/en/privacy/',
  },
  terms: {
    tr: '/kullanim-kosullari/',
    en: '/en/terms/',
  },
};

export const SITE_URL = 'https://muhammedcmn.github.io';
export const BASE_PATH = '/synko-smart-home';

export function withBase(path: string): string {
  const cleanBase = BASE_PATH.endsWith('/') ? BASE_PATH.slice(0, -1) : BASE_PATH;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') return `${cleanBase}/`;
  return `${cleanBase}${cleanPath}`;
}

export function getFullUrl(path: string): string {
  return `${SITE_URL}${withBase(path)}`;
}

export function getRouteUrl(key: RouteKey, lang: Lang): string {
  return withBase(ROUTE_MAP[key][lang]);
}

export function getAlternateUrl(key: RouteKey, targetLang: Lang): string {
  return withBase(ROUTE_MAP[key][targetLang]);
}
