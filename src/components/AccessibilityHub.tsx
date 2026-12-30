import { useState, useEffect } from 'react';
import {
  Accessibility,
  ArrowUp,
  RefreshCw,
  Mic,
  MicOff,
  Sun,
  Moon,
  Monitor,
  Volume2,
  Square,
  Hand,
  X,
  Check,
} from 'lucide-react';
import type { Language, Translations } from '../lib/i18n';
import { FlagIcon } from './CountryFlags';

export type ThemeMode = 'auto' | 'light' | 'dark';
export type ContrastMode = 'normal' | 'high' | 'soft';
export type FontScale = 'base' | 'md' | 'lg';
export type SpacingMode = 'normal' | 'wide';

interface AccessibilityHubProps {
  t: Translations;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  contrast: ContrastMode;
  onChangeContrast: (mode: ContrastMode) => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  spacing: SpacingMode;
  onChangeSpacing: (mode: SpacingMode) => void;
  onVoiceCommand: (command: string) => void;
  gestureEnabled: boolean;
  onToggleGesture: (enabled: boolean) => void;
  updateAvailable: { version: string; message?: string } | null;
  onApplyUpdate: () => void;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SPEECH_LOCALE: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
};

const LIBRAS_PHRASES = [
  { term: 'Olá / Bom dia', hint: 'Mão aberta erguida com leve aceno lateral próximo ao rosto.' },
  { term: 'Consulta Médica', hint: 'Dedo médio tocando o dorso do punho (pulso) duas vezes.' },
  { term: 'Dor / Onde dói?', hint: 'Dedo indicador apontando a região + expressão facial de pergunta.' },
  { term: 'Joelho / Perna', hint: 'Sinal indicador diretamente na articulação ou movimento de flexão.' },
  { term: 'Agendar Horário', hint: 'Mão em "A" simulando anotar na palma oposta + sinal de relógio no pulso.' },
  { term: 'Obrigado(a)', hint: 'Mão aberta partindo da testa ou queixo para frente com expressão acolhedora.' },
];

const UPDATE_POPUP_COPY: Record<
  Language,
  {
    laterBtn: string;
    defaultMsg: string;
    reopenTitle: string;
    versionLabel: string;
  }
> = {
  pt: {
    laterBtn: 'Depois',
    defaultMsg: 'Uma nova versão do site está pronta com atualizações e melhorias.',
    reopenTitle: 'Nova versão disponível — Clique para ver detalhes',
    versionLabel: 'Versão',
  },
  en: {
    laterBtn: 'Later',
    defaultMsg: 'A new version of the site is ready with updates and improvements.',
    reopenTitle: 'New version available — Click to view details',
    versionLabel: 'Version',
  },
  es: {
    laterBtn: 'Más tarde',
    defaultMsg: 'Una nueva versión del sitio está lista con actualizaciones y mejoras.',
    reopenTitle: 'Nueva versión disponible — Clic para ver detalles',
    versionLabel: 'Versión',
  },
  fr: {
    laterBtn: 'Plus tard',
    defaultMsg: 'Une nouvelle version du site est prête avec des améliorations.',
    reopenTitle: 'Nouvelle version disponible — Cliquer pour voir les détails',
    versionLabel: 'Version',
  },
};

export function AccessibilityHub({
  t,
  lang,
  onChangeLang,
  themeMode,
  onChangeTheme,
  contrast,
  onChangeContrast,
  fontScale,
  onChangeFontScale,
  spacing,
  onChangeSpacing,
  onVoiceCommand,
  gestureEnabled,
  onToggleGesture,
  updateAvailable,
  onApplyUpdate,
}: AccessibilityHubProps) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [librasOpen, setLibrasOpen] = useState(false);
  const [updatePopupOpen, setUpdatePopupOpen] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const [listening, setListening] = useState(false);
  const [voiceToast, setVoiceToast] = useState('');
  const [reading, setReading] = useState(false);
  const [vlibrasRequested, setVlibrasRequested] = useState(false);
  const updateCopy = UPDATE_POPUP_COPY[lang] ?? UPDATE_POPUP_COPY.pt;

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollPct(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100)));
      setScrollPct(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activateVLibras = () => {
    setLibrasOpen(true);
    if (vlibrasRequested) return;
    setVlibrasRequested(true);
    try {
      const existingScript = document.getElementById('vlibras-script');
      if (!existingScript) {
        const script = document.createElement('script');
        script.id = 'vlibras-script';
        script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
        script.async = true;
        script.onload = () => {
          const win = window as unknown as {
            VLibras?: { Widget: new (url: string) => void };
          };
          if (win.VLibras?.Widget) {
            new win.VLibras.Widget('https://vlibras.gov.br/app');
          }
        };
        document.body.appendChild(script);
      }
    } catch {
      // Safe offline/sandbox fallback: visual LIBRAS guide remains open
    }
  };

  const toggleVoiceNav = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      setVoiceToast(t.a11y.voiceUnsupported);
      window.setTimeout(() => setVoiceToast(''), 3500);
      return;
    }

    if (listening) {
      setListening(false);
      return;
    }

    const rec = new SR();
    rec.lang = SPEECH_LOCALE[lang];
    rec.interimResults = false;
    setListening(true);
    setVoiceToast(t.a11y.voiceListening);

    rec.onresult = (event) => {
      const transcript = (event.results?.[0]?.[0]?.transcript || '').toLowerCase();
      setVoiceToast(`“${transcript}”`);
      onVoiceCommand(transcript);
      window.setTimeout(() => setVoiceToast(''), 3000);
    };
    rec.onerror = () => {
      setListening(false);
      setVoiceToast('');
    };
    rec.onend = () => {
      setListening(false);
    };
    rec.start();
  };

  const toggleReadPage = () => {
    if (!('speechSynthesis' in window)) return;
    if (reading) {
      window.speechSynthesis.cancel();
      setReading(false);
      return;
    }
    const summary = `${t.hero.kicker}. ${t.hero.titleLine1} ${t.hero.titleEmphasis}. ${t.hero.subtitle}. ${t.booking.scheduleCardTitle}: ${t.booking.mon}, ${t.booking.tueThu}, ${t.booking.wedFri}. ${t.about.unimedTitle}: ${t.about.unimedDesc}`;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(summary);
    utter.lang = SPEECH_LOCALE[lang];
    utter.onend = () => setReading(false);
    utter.onerror = () => setReading(false);
    setReading(true);
    window.speechSynthesis.speak(utter);
  };

  // Circle stroke math for scroll progress indicator
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (scrollPct / 100) * circumference;

  return (
    <>
      {/* Update Available Symbol + Popup Notice */}
      {updateAvailable && (
        updatePopupOpen ? (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-28 right-4 z-50 w-[calc(100vw-2rem)] max-w-xs bg-white dark:bg-[#0B1E2D] border border-[#087E8B]/30 dark:border-[#14B8A6]/35 rounded-2xl shadow-2xl p-4 space-y-3"
          >
            <div className="flex items-start gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-[#087E8B]/12 dark:bg-[#14B8A6]/15 text-[#087E8B] dark:text-[#14B8A6] flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#B89242] ring-2 ring-white dark:ring-[#0B1E2D]"
                />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-xs font-bold text-[#0B3954] dark:text-white leading-snug">
                    {t.a11y.updateAvailable}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setUpdatePopupOpen(false)}
                    aria-label={updateCopy.laterBtn}
                    className="p-1 -m-1 rounded-md text-[#1F2937]/50 dark:text-[#CBD9E4]/60 hover:text-[#0B3954] dark:hover:text-white hover:bg-[#0B3954]/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] font-semibold text-[#087E8B] dark:text-[#14B8A6] tabular-nums">
                  {updateCopy.versionLabel} {updateAvailable.version}
                </p>
                <p className="text-xs text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
                  {updateAvailable.message || updateCopy.defaultMsg}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setUpdatePopupOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#1F2937]/75 dark:text-[#CBD9E4] hover:bg-[#0B3954]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {updateCopy.laterBtn}
              </button>
              <button
                type="button"
                onClick={onApplyUpdate}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
                <span>{t.a11y.updateBtn}</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setUpdatePopupOpen(true)}
            title={updateCopy.reopenTitle}
            aria-label={updateCopy.reopenTitle}
            className="fixed top-28 right-4 z-50 w-11 h-11 rounded-full bg-[#087E8B] hover:bg-[#06636E] text-white shadow-xl border border-white/25 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-[#B89242] ring-2 ring-[#087E8B]"
            />
          </button>
        )
      )}

      {/* Voice Toast Feedback */}
      {voiceToast && (
        <div className="fixed bottom-[148px] right-[76px] z-50 px-3.5 py-2 rounded-xl bg-[#0B3954] text-white text-xs font-medium shadow-lg border border-white/15 max-w-[240px]">
          {voiceToast}
        </div>
      )}

      {/* Right-Edge Vertical Dock: Accessibility & Microphone Aligned Directly Above WhatsApp */}
      <div className="fixed bottom-[140px] right-5 z-40 flex flex-col items-center gap-3">
        {/* Accessibility Drawer Trigger */}
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          aria-label={t.a11y.buttonLabel}
          title={t.a11y.buttonLabel}
          className="w-12 h-12 rounded-full bg-white dark:bg-[#0F2333] border border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-[#BFD7EA] shadow-lg hover:border-[#087E8B] flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        >
          <Accessibility className="w-5 h-5" />
        </button>

        {/* Voice Navigation Quick Trigger */}
        <button
          type="button"
          onClick={toggleVoiceNav}
          aria-label={t.a11y.voiceNavBtn}
          title={t.a11y.voiceNavBtn}
          className={`w-12 h-12 rounded-full border shadow-lg flex items-center justify-center transition-all hover:scale-105 cursor-pointer ${
            listening
              ? 'bg-red-600 border-red-600 text-white'
              : 'bg-white dark:bg-[#0F2333] border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-[#BFD7EA] hover:border-[#087E8B]'
          }`}
        >
          {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
      </div>

      {/* Bottom-Left Scroll-to-Top with Circular Percentage Progress */}
      {scrollPct > 4 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={`${t.a11y.scrollTop} (${scrollPct}%)`}
          title={`${t.a11y.scrollTop} (${scrollPct}%)`}
          className="fixed bottom-5 left-5 z-40 w-12 h-12 rounded-full bg-white dark:bg-[#0F2333] shadow-md flex items-center justify-center text-[#0B3954] dark:text-white transition-transform hover:scale-105 cursor-pointer"
        >
          <svg className="absolute inset-0 -rotate-90 w-12 h-12" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="3"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#087E8B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="relative flex flex-col items-center leading-none">
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="text-[9px] font-bold tabular-nums">{scrollPct}%</span>
          </span>
        </button>
      )}

      {/* Accessibility Popover Panel (opens beside the right-edge dock) */}
      {panelOpen && (
        <div className="fixed bottom-5 right-[76px] z-50 w-[calc(100vw-6rem)] max-w-[330px] bg-white dark:bg-[#0B1E2D] border border-[#0B3954]/15 dark:border-white/15 rounded-2xl shadow-2xl p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#0B3954]/10 dark:border-white/10">
            <h3 className="text-sm font-semibold text-[#0B3954] dark:text-white">
              {t.a11y.panelTitle}
            </h3>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Fechar"
              className="p-1 rounded-md hover:bg-[#0B3954]/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Language Flags */}
          <div>
            <p className="text-[11px] font-semibold text-[#1F2937]/65 dark:text-[#BFD7EA] mb-2">
              Idioma / Language
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {(['pt', 'en', 'es', 'fr'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`flex flex-col items-center gap-1 py-2 rounded-lg border text-[10px] font-semibold uppercase transition-colors cursor-pointer ${
                    lang === code
                      ? 'border-[#087E8B] bg-[#E8F2F8] dark:bg-white/10 text-[#0B3954] dark:text-white'
                      : 'border-[#0B3954]/10 dark:border-white/10 text-[#1F2937]/70 dark:text-[#CBD9E4]'
                  }`}
                >
                  <FlagIcon lang={code} />
                  <span>{code}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Auto / Light / Dark Theme */}
          <div>
            <p className="text-[11px] font-semibold text-[#1F2937]/65 dark:text-[#BFD7EA] mb-2">
              {t.a11y.themeLabel}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'auto' as ThemeMode, label: t.a11y.themeAuto, icon: Monitor },
                { id: 'light' as ThemeMode, label: t.a11y.themeLight, icon: Sun },
                { id: 'dark' as ThemeMode, label: t.a11y.themeDark, icon: Moon },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTheme(id)}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    themeMode === id
                      ? 'bg-[#087E8B] border-[#087E8B] text-white'
                      : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#E5EDF2]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Adjustable Contrast */}
          <div>
            <p className="text-[11px] font-semibold text-[#1F2937]/65 dark:text-[#BFD7EA] mb-2">
              {t.a11y.contrastLabel}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['normal', t.a11y.contrastNormal],
                  ['high', t.a11y.contrastHigh],
                  ['soft', t.a11y.contrastSoft],
                ] as [ContrastMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeContrast(id)}
                  className={`py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    contrast === id
                      ? 'bg-[#0B3954] border-[#0B3954] text-white dark:bg-[#087E8B] dark:border-[#087E8B]'
                      : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#E5EDF2]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Font Size & Spacing */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[#1F2937]/65 dark:text-[#BFD7EA] mb-1.5">
                {t.a11y.fontSizeLabel}
              </p>
              <div className="flex gap-1">
                {(
                  [
                    ['base', 'A'],
                    ['md', 'A+'],
                    ['lg', 'A++'],
                  ] as [FontScale, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeFontScale(id)}
                    className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      fontScale === id
                        ? 'bg-[#087E8B] border-[#087E8B] text-white'
                        : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#1F2937]/65 dark:text-[#BFD7EA] mb-1.5">
                {t.a11y.spacingLabel}
              </p>
              <button
                type="button"
                onClick={() => onChangeSpacing(spacing === 'normal' ? 'wide' : 'normal')}
                className={`w-full py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                  spacing === 'wide'
                    ? 'bg-[#087E8B] border-[#087E8B] text-white'
                    : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white'
                }`}
              >
                {spacing === 'wide' ? t.a11y.spacingWide : t.a11y.spacingNormal}
              </button>
            </div>
          </div>

          {/* Screen Reader & LIBRAS */}
          <div className="space-y-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
            <button
              type="button"
              onClick={toggleReadPage}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#E8F2F8] dark:bg-white/10 text-[#0B3954] dark:text-white text-xs font-semibold hover:bg-[#087E8B] hover:text-white transition-colors cursor-pointer"
            >
              {reading ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-4 h-4" />}
              {reading ? t.a11y.stopReadingBtn : t.a11y.readPageBtn}
            </button>

            <button
              type="button"
              onClick={activateVLibras}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#087E8B] text-[#087E8B] dark:text-[#BFD7EA] text-xs font-semibold hover:bg-[#087E8B] hover:text-white transition-colors cursor-pointer"
            >
              <Hand className="w-4 h-4" />
              {t.a11y.librasBtn}
            </button>
          </div>

          {/* Gesture Navigation Toggle */}
          <div className="pt-2 border-t border-[#0B3954]/10 dark:border-white/10 space-y-1.5">
            <button
              type="button"
              onClick={() => onToggleGesture(!gestureEnabled)}
              className="w-full flex items-center justify-between text-xs font-semibold text-[#0B3954] dark:text-white cursor-pointer"
            >
              <span>{t.a11y.gestureLabel}</span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] ${
                  gestureEnabled
                    ? 'bg-[#087E8B] text-white'
                    : 'bg-[#0B3954]/10 dark:bg-white/10 text-[#1F2937] dark:text-[#CBD9E4]'
                }`}
              >
                {gestureEnabled && <Check className="w-3 h-3" />}
                {gestureEnabled ? 'ON' : 'OFF'}
              </span>
            </button>
            <p className="text-[11px] text-[#1F2937]/65 dark:text-[#BFD7EA]/80 leading-snug">
              {t.a11y.gestureHint}
            </p>
            <p className="text-[11px] text-[#1F2937]/65 dark:text-[#BFD7EA]/80 leading-snug">
              {t.a11y.voiceCommandsHint}
            </p>
          </div>
        </div>
      )}

      {/* LIBRAS Accessibility Modal */}
      {librasOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-5"
          onClick={() => setLibrasOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-[#0B1E2D] border border-[#0B3954]/15 dark:border-white/15 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B3954] dark:text-white">
                  {t.a11y.librasTitle}
                </h3>
                <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] mt-1">
                  {t.a11y.librasDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLibrasOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#0B3954]/5 dark:hover:bg-white/10 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
              {LIBRAS_PHRASES.map((p) => (
                <div
                  key={p.term}
                  className="bg-[#F5F5F5] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-3.5"
                >
                  <p className="text-sm font-semibold text-[#0B3954] dark:text-[#D4B46A]">
                    {p.term}
                  </p>
                  <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] mt-1 leading-relaxed">
                    {p.hint}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#087E8B] dark:text-[#BFD7EA] pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
              {t.a11y.librasNote}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
