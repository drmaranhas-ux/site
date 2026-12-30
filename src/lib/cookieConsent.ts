export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  externalMedia: boolean;
  updatedAt: string;
}

export const COOKIE_CONSENT_KEY = 'mr_cookie_consent_v1';
export const COOKIE_CONSENT_EVENT = 'mr-cookie-consent-updated';

export function getSavedCookiePreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.preferences !== 'boolean' || typeof parsed.externalMedia !== 'boolean') {
      return null;
    }
    return {
      essential: true,
      preferences: parsed.preferences,
      externalMedia: parsed.externalMedia,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookiePreferences(
  prefs: Pick<CookiePreferences, 'preferences' | 'externalMedia'>
): CookiePreferences {
  const saved: CookiePreferences = {
    essential: true,
    preferences: prefs.preferences,
    externalMedia: prefs.externalMedia,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(saved));
    window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: saved }));
  } catch {
    // Ignore storage errors
  }
  return saved;
}
