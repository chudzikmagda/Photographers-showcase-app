export type AnalyticsConsent = 'accepted' | 'rejected';
export type ConsentState = AnalyticsConsent | 'pending' | null;

export const CONSENT_STORAGE_KEY = 'analytics-consent';
const CONSENT_CHANGED_EVENT = 'analytics-consent-changed';
const ANALYTICS_COOKIE_NAMES = new Set(['_ga', '_gid', '_gat']);
const ANALYTICS_COOKIE_PREFIXES = ['_ga_', '_gat_', '_gac_', '_gcl_', '_hj'];

const isAnalyticsCookie = (name: string): boolean =>
  ANALYTICS_COOKIE_NAMES.has(name) ||
  ANALYTICS_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix));

export const getAnalyticsConsent = (): AnalyticsConsent | null => {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch (error) {
    console.error('Unable to read analytics consent:', error);
    return null;
  }
};

export const saveAnalyticsConsent = (consent: AnalyticsConsent): void => {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
};

export const subscribeConsent = (onChange: () => void): (() => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== CONSENT_STORAGE_KEY && event.key !== null) return;
    onChange();
  };

  window.addEventListener('storage', onStorage);
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
  };
};

export const clearAnalyticsCookies = (): void => {
  const { hostname, pathname } = window.location;
  const domains = new Set(['', `; domain=${hostname}`, `; domain=.${hostname}`]);
  const parts = hostname.split('.');

  for (let i = 1; i < parts.length - 1; i += 1) {
    const domain = parts.slice(i).join('.');
    domains.add(`; domain=${domain}`);
    domains.add(`; domain=.${domain}`);
  }

  const paths = new Set(['/']);
  const pathParts = pathname.split('/').filter(Boolean);
  pathParts.forEach((_, index) => {
    paths.add(`/${pathParts.slice(0, index + 1).join('/')}`);
  });

  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.trim().split('=')[0];
    if (!name || !isAnalyticsCookie(name)) return;

    domains.forEach((domain) => {
      paths.forEach((path) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}${domain}`;
      });
    });
  });
};
