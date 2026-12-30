import { useState, useEffect } from 'react';
import { Cookie, X, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../lib/i18n';
import type { RoutePath } from './Header';
import {
  getSavedCookiePreferences,
  saveCookiePreferences,
} from '../lib/cookieConsent';

interface CookieConsentBannerProps {
  lang: Language;
  forceOpen?: boolean;
  onClose?: () => void;
  onNavigate: (route: RoutePath) => void;
}

const BANNER_COPY: Record<
  Language,
  {
    title: string;
    body: string;
    privacy: string;
    cookies: string;
    acceptAll: string;
    essentialOnly: string;
    customize: string;
    save: string;
    essential: string;
    preferences: string;
    externalMedia: string;
  }
> = {
  pt: {
    title: 'Privacidade e Cookies',
    body: 'Usamos cookies essenciais e preferências locais para acessibilidade, tema e desempenho. Você pode escolher quais categorias permitir.',
    privacy: 'Política de Privacidade',
    cookies: 'Política de Cookies',
    acceptAll: 'Aceitar todos',
    essentialOnly: 'Apenas essenciais',
    customize: 'Personalizar',
    save: 'Salvar escolhas',
    essential: 'Essenciais (sempre ativos)',
    preferences: 'Preferências e acessibilidade',
    externalMedia: 'Mídia externa (Instagram e vídeo)',
  },
  en: {
    title: 'Privacy & Cookies',
    body: 'We use essential cookies and local preferences for accessibility, theme, and performance. You can choose which categories to allow.',
    privacy: 'Privacy Policy',
    cookies: 'Cookies Policy',
    acceptAll: 'Accept all',
    essentialOnly: 'Essential only',
    customize: 'Customize',
    save: 'Save choices',
    essential: 'Essential (always active)',
    preferences: 'Preferences & accessibility',
    externalMedia: 'External media (Instagram & video)',
  },
  es: {
    title: 'Privacidad y Cookies',
    body: 'Usamos cookies esenciales y preferencias locales para accesibilidad, tema y rendimiento. Puede elegir qué categorías permitir.',
    privacy: 'Política de Privacidad',
    cookies: 'Política de Cookies',
    acceptAll: 'Aceptar todos',
    essentialOnly: 'Solo esenciales',
    customize: 'Personalizar',
    save: 'Guardar opciones',
    essential: 'Esenciales (siempre activos)',
    preferences: 'Preferencias y accesibilidad',
    externalMedia: 'Medios externos (Instagram y video)',
  },
  fr: {
    title: 'Confidentialité et Cookies',
    body: 'Nous utilisons des cookies essentiels et des préférences locales pour l’accessibilité, le thème et les performances.',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
    acceptAll: 'Tout accepter',
    essentialOnly: 'Essentiels seuls',
    customize: 'Personnaliser',
    save: 'Enregistrer',
    essential: 'Essentiels (toujours actifs)',
    preferences: 'Préférences et accessibilité',
    externalMedia: 'Médias externes (Instagram et vidéo)',
  },
};

export function CookieConsentBanner({
  lang,
  forceOpen = false,
  onClose,
  onNavigate,
}: CookieConsentBannerProps) {
  const [visible, setVisible] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [prefsEnabled, setPrefsEnabled] = useState(true);
  const [mediaEnabled, setMediaEnabled] = useState(true);

  useEffect(() => {
    const saved = getSavedCookiePreferences();
    if (forceOpen) {
      setVisible(true);
      setShowOptions(true);
      setPrefsEnabled(saved?.preferences ?? true);
      setMediaEnabled(saved?.externalMedia ?? true);
      return;
    }
    if (!saved) {
      const timer = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [forceOpen]);

  if (!visible) return null;

  const c = BANNER_COPY[lang];

  const finish = (prefs: { preferences: boolean; externalMedia: boolean }) => {
    saveCookiePreferences(prefs);
    setVisible(false);
    setShowOptions(false);
    onClose?.();
  };

  return (
    <aside
      role="dialog"
      aria-label={c.title}
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[440px] z-40 rounded-2xl border border-[#0B3954]/15 dark:border-white/20 bg-white/97 dark:bg-[#0B1E2D]/97 backdrop-blur-md shadow-2xl p-5 space-y-3.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[#0B3954] dark:text-white">
          <Cookie className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0" />
          <h2 className="text-sm font-bold">{c.title}</h2>
        </div>
        {forceOpen && (
          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onClose?.();
            }}
            aria-label="Fechar"
            className="p-1 rounded-lg text-[#1F2937]/60 dark:text-[#BFD7EA] hover:bg-[#0B3954]/8 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className="text-xs text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
        {c.body}{' '}
        <button
          type="button"
          onClick={() => onNavigate('/privacidade')}
          className="font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline cursor-pointer"
        >
          {c.privacy}
        </button>
        {' • '}
        <button
          type="button"
          onClick={() => onNavigate('/cookies')}
          className="font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline cursor-pointer"
        >
          {c.cookies}
        </button>
        .
      </p>

      {showOptions && (
        <div className="space-y-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10 text-xs">
          <div className="flex items-center justify-between text-[#0B3954] dark:text-white">
            <span className="font-medium">{c.essential}</span>
            <input type="checkbox" checked disabled className="w-4 h-4 accent-[#087E8B]" />
          </div>
          <label className="flex items-center justify-between text-[#0B3954] dark:text-[#CBD9E4] cursor-pointer">
            <span>{c.preferences}</span>
            <input
              type="checkbox"
              checked={prefsEnabled}
              onChange={(e) => setPrefsEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#087E8B]"
            />
          </label>
          <label className="flex items-center justify-between text-[#0B3954] dark:text-[#CBD9E4] cursor-pointer">
            <span>{c.externalMedia}</span>
            <input
              type="checkbox"
              checked={mediaEnabled}
              onChange={(e) => setMediaEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#087E8B]"
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => finish({ preferences: true, externalMedia: true })}
          className="px-3.5 py-2 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          {c.acceptAll}
        </button>
        {showOptions ? (
          <button
            type="button"
            onClick={() =>
              finish({ preferences: prefsEnabled, externalMedia: mediaEnabled })
            }
            className="px-3.5 py-2 rounded-lg bg-[#0B3954] hover:bg-[#082A3F] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {c.save}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => finish({ preferences: false, externalMedia: false })}
              className="px-3 py-2 rounded-lg border border-[#0B3954]/15 dark:border-white/20 text-[#0B3954] dark:text-white hover:bg-[#F4F9FC] dark:hover:bg-white/10 text-xs font-semibold transition-colors cursor-pointer"
            >
              {c.essentialOnly}
            </button>
            <button
              type="button"
              onClick={() => setShowOptions(true)}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {c.customize}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
