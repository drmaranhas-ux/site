import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Stethoscope,
  ShieldCheck,
  Building2,
  MapPin,
  Phone,
  PhoneCall,
  Mail,
  Clock,
  ExternalLink,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  X,
  Check,
  Lock,
  Calendar,
  Pencil,
  Play,
  Image as ImageIcon,
  Home,
  HeartHandshake,
  Activity,
  Bone,
  Spline,
  Cookie,
  SlidersHorizontal,
  FileText,
} from 'lucide-react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, APP_LOCAL_VERSION, ADMIN_EMAIL } from './lib/firebase';
import { TRANSLATIONS, type Language } from './lib/i18n';
import {
  type ServiceId,
  WHATSAPP_URL,
  CMRB_SITE_URL,
} from './lib/schedule';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header, type RoutePath } from './components/Header';
import { FlagIcon } from './components/CountryFlags';
import { Tour360Section } from './components/Tour360Section';
import { BookingSection } from './components/BookingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ChatWidget } from './components/ChatWidget';
import {
  AccessibilityHub,
  type ThemeMode,
  type ContrastMode,
  type FontScale,
  type SpacingMode,
} from './components/AccessibilityHub';
import { AdminPanel } from './components/AdminPanel';
import InstagramWidget, { INSTAGRAM_URL } from './components/InstagramWidget';
import { WhoAmIPage, ExperiencePage, WhereIPracticePage } from './components/AboutPages';
import { BrandLogo } from './components/BrandLogo';
import { CustomBlocksRenderer } from './components/CustomBlocksRenderer';
import { VisualEditor } from './components/VisualEditor';
import { FaqSection } from './components/FaqSection';
import { PrivacyAndCookiesPage } from './components/PrivacyAndCookiesPage';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';
import { ClinicGoogleMap } from './components/ClinicGoogleMap';
import { SimulatorGallery } from './components/SimulatorGallery';
import {
  COOKIE_CONSENT_EVENT,
  getSavedCookiePreferences,
} from './lib/cookieConsent';
import {
  DEFAULT_SITE_CONTENT,
  loadAdminDraftContent,
  loadPublishedSiteContent,
  publishSiteContent,
  resetAllSiteContent,
  sanitizeHref,
  saveDraftSiteContent,
  type SiteContentPayload,
} from './lib/siteContent';

const DOCTOR_BANNER_IMAGE = '/assets/aistudio/banner_dr_maranhas_dc31b387.png';
const DOCTOR_AVATAR_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-28_at_18.04.36_32c4db0c.jpeg';
const FACEBOOK_URL = 'https://www.facebook.com/joseroberto.maranhasbrandao';

const SERVICE_IMAGES: Record<ServiceId, string> = {
  consultation: '/src/assets/images/svc_img_consultation_1798660189507.jpg',
  knee: '/src/assets/images/svc_img_knee_1798660189412.jpg',
  fracture: '/src/assets/images/svc_img_fracture_1798660190441.jpg',
  spine: '/src/assets/images/svc_img_spine_1798660188897.jpg',
};

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/sobre/quem-sou',
  '/sobre/experiencia',
  '/sobre/locais',
  '/sobre/tour-360',
  '/servicos',
  '/agendamento',
  '/depoimentos',
  '/contato',
  '/privacidade',
  '/cookies',
];

const SWIPE_PAGE_ORDER: RoutePath[] = [
  '/',
  '/sobre/quem-sou',
  '/sobre/experiencia',
  '/sobre/locais',
  '/servicos',
  '/sobre/tour-360',
  '/agendamento',
  '/depoimentos',
  '/contato',
];

function parseRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/sobre/historia') return '/sobre/quem-sou';
  if (clean === '/sobre/equipe') return '/sobre/experiencia';
  return (VALID_ROUTES.includes(clean as RoutePath) ? clean : '/') as RoutePath;
}

function getInitialStorage<T extends string>(key: string, fallback: T): T {
  try {
    const val = window.localStorage.getItem(key);
    return (val as T) || fallback;
  } catch {
    return fallback;
  }
}

const HERO_VIDEO_URL =
  'https://res.cloudinary.com/tqpomrnd/video/upload/q_auto,f_auto/Doctor_holding_knee_prosthesis_a__744a1d8a_lwhuw6.mp4';
const HERO_VIDEO_POSTER =
  'https://res.cloudinary.com/tqpomrnd/video/upload/so_0,q_auto,f_jpg/Doctor_holding_knee_prosthesis_a__744a1d8a_lwhuw6.jpg';

const HERO_MEDIA_STORAGE_KEY = 'mr_hero_media_mode';

const HERO_MEDIA_LABELS: Record<Language, { video: string; photo: string; group: string }> = {
  pt: { video: 'Vídeo', photo: 'Foto', group: 'Alternar entre vídeo e foto do banner' },
  en: { video: 'Video', photo: 'Photo', group: 'Switch between banner video and photo' },
  es: { video: 'Video', photo: 'Foto', group: 'Cambiar entre video y foto del banner' },
  fr: { video: 'Vidéo', photo: 'Photo', group: 'Basculer entre la vidéo et la photo de la bannière' },
};

function ParallaxHeroBanner({
  imageUrl,
  defaultMode = 'video',
  lang,
  editorActive = false,
}: {
  imageUrl?: string;
  defaultMode?: 'video' | 'photo';
  lang: Language;
  editorActive?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [visitorMode, setVisitorMode] = useState<'video' | 'photo' | null>(() => {
    try {
      const saved = window.localStorage.getItem(HERO_MEDIA_STORAGE_KEY);
      return saved === 'video' || saved === 'photo' ? saved : null;
    } catch {
      return null;
    }
  });

  const hasCustomOverride =
    Boolean(imageUrl) && imageUrl !== DOCTOR_BANNER_IMAGE;
  const isCustomVideo =
    hasCustomOverride && /\.(mp4|webm|mov)(\?|$)/i.test(imageUrl!);
  const isCustomImage = hasCustomOverride && !isCustomVideo;

  const videoSrc = isCustomVideo ? imageUrl! : HERO_VIDEO_URL;
  const photoSrc = isCustomImage ? imageUrl! : DOCTOR_BANNER_IMAGE;

  const activeMode: 'video' | 'photo' = editorActive
    ? defaultMode
    : visitorMode ?? defaultMode;

  const selectMode = (mode: 'video' | 'photo') => {
    setVisitorMode(mode);
    try {
      window.localStorage.setItem(HERO_MEDIA_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const mediaEl = mediaRef.current;
    const sectionEl = sectionRef.current;
    const videoEl = videoRef.current;
    if (!mediaEl || !sectionEl) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      if (motionQuery.matches) {
        mediaEl.style.transform = 'translate3d(0, 0, 0)';
        if (videoEl && !videoEl.paused) {
          videoEl.pause();
        }
        return;
      }
      if (videoEl && videoEl.paused) {
        videoEl.play().catch(() => {
          // Ignore autoplay restriction error
        });
      }
      const maxShift = sectionEl.offsetHeight * 0.4;
      const shift = Math.min(Math.max(0, window.scrollY * 0.3), maxShift);
      mediaEl.style.transform = `translate3d(0, ${shift}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    motionQuery.addEventListener?.('change', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      motionQuery.removeEventListener?.('change', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [videoSrc, activeMode]);

  const handleScrollDown = () => {
    const target = document.getElementById('cuidado-ortopedico');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const labels = HERO_MEDIA_LABELS[lang];

  return (
    <section
      ref={sectionRef}
      aria-label="Dr. José Roberto Maranhas Júnior — Ortopedia e Traumatologia CRM-MG 16833"
      className="relative w-full aspect-[16/9] max-h-[760px] overflow-hidden bg-[#0B3954] border-b border-[#0B3954]/10 dark:border-white/10"
    >
      <div
        ref={mediaRef}
        className="w-full h-full will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        {activeMode === 'photo' ? (
          <img
            src={photoSrc}
            alt="Dr. José Roberto Maranhas Júnior — Ortopedia e Traumatologia CRM-MG 16833"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top select-none pointer-events-none block"
          />
        ) : (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={isCustomVideo ? undefined : HERO_VIDEO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            aria-hidden="true"
            className="w-full h-full object-cover object-center select-none pointer-events-none block"
          />
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B3954]/30 to-transparent" />

      <div
        role="group"
        aria-label={labels.group}
        className="inline-flex items-center gap-0.5 p-1 rounded-full bg-white/90 dark:bg-[#0B1E2D]/85 backdrop-blur-sm border border-[#0B3954]/15 dark:border-white/20 shadow-md absolute bottom-3 right-3 sm:bottom-4 sm:right-5 z-10"
      >
        <button
          type="button"
          onClick={() => selectMode('video')}
          aria-pressed={activeMode === 'video'}
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeMode === 'video'
              ? 'bg-[#087E8B] text-white shadow-sm'
              : 'text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#0B3954]/8 dark:hover:bg-white/10'
          }`}
        >
          <Play className="w-3 h-3 fill-current" />
          <span>{labels.video}</span>
        </button>
        <button
          type="button"
          onClick={() => selectMode('photo')}
          aria-pressed={activeMode === 'photo'}
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeMode === 'photo'
              ? 'bg-[#087E8B] text-white shadow-sm'
              : 'text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#0B3954]/8 dark:hover:bg-white/10'
          }`}
        >
          <ImageIcon className="w-3 h-3" />
          <span>{labels.photo}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Rolar para o conteúdo principal"
        className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#0B3954] shadow-md border border-[#0B3954]/10 transition-colors absolute bottom-4 left-1/2 -translate-x-1/2 cursor-pointer z-10"
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </section>
  );
}

function PageBreadcrumb({
  homeLabel,
  currentLabel,
  onHome,
}: {
  homeLabel: string;
  currentLabel: string;
  onHome: () => void;
}) {
  return (
    <div className="bg-[#F4F9FC] dark:bg-[#0B1E2D] border-b border-[#0B3954]/8 dark:border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-3 flex items-center gap-2 text-xs text-[#1F2937]/65 dark:text-[#BFD7EA]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onHome();
          }}
          className="inline-flex items-center gap-1.5 hover:text-[#087E8B] font-medium transition-colors"
        >
          <Home className="w-3.5 h-3.5 shrink-0" strokeWidth={1.65} aria-hidden="true" />
          <span>{homeLabel}</span>
        </a>
        <ChevronRight className="w-3.5 h-3.5 opacity-50" />
        <span className="font-semibold text-[#0B3954] dark:text-white">{currentLabel}</span>
      </div>
    </div>
  );
}

function ClinicApp() {
  const [route, setRoute] = useState<RoutePath>(() => parseRoute(window.location.pathname));
  const [lang, setLang] = useState<Language>(() => {
    const saved = getInitialStorage<string>('mr_lang', 'pt');
    return saved === 'pt' || saved === 'en' || saved === 'es' || saved === 'fr'
      ? saved
      : 'pt';
  });
  const [themeMode, setThemeMode] = useState<ThemeMode>(() =>
    getInitialStorage<ThemeMode>('mr_theme_v2', 'light')
  );
  const [contrast, setContrast] = useState<ContrastMode>(() =>
    getInitialStorage<ContrastMode>('mr_contrast', 'normal')
  );
  const [fontScale, setFontScale] = useState<FontScale>(() =>
    getInitialStorage<FontScale>('mr_font', 'base')
  );
  const [spacing, setSpacing] = useState<SpacingMode>(() =>
    getInitialStorage<SpacingMode>('mr_spacing', 'normal')
  );
  const [gestureEnabled, setGestureEnabled] = useState<boolean>(true);

  const [user, setUser] = useState<User | null>(null);
  const [introOpen, setIntroOpen] = useState<boolean>(true);
  const [adminOpen, setAdminOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [externalMediaAllowed, setExternalMediaAllowed] = useState<boolean>(() => {
    const saved = getSavedCookiePreferences();
    return saved ? saved.externalMedia : true;
  });
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceId | null>(null);
  const [preselectedService, setPreselectedService] = useState<ServiceId | null>(null);
  const [updateAvailable, setUpdateAvailable] = useState<{
    version: string;
    message?: string;
  } | null>(null);

  // Elementor-style Visual Editor state
  const [siteContent, setSiteContent] = useState<SiteContentPayload>(DEFAULT_SITE_CONTENT);
  const [editorActive, setEditorActive] = useState(false);
  const [editorDirty, setEditorDirty] = useState(false);
  const [editorSaving, setEditorSaving] = useState(false);
  const [editorPublishing, setEditorPublishing] = useState(false);
  const [editorStatusMsg, setEditorStatusMsg] = useState('');
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  const isVerifiedAdmin = Boolean(user?.emailVerified && user.email === ADMIN_EMAIL);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const t = TRANSLATIONS[lang];

  // Load published CMS content for all visitors
  useEffect(() => {
    let active = true;
    loadPublishedSiteContent().then((loaded) => {
      if (active && loaded) {
        setSiteContent(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const openVisualEditor = useCallback(async () => {
    if (!isVerifiedAdmin) {
      setAdminOpen(true);
      return;
    }
    setEditorActive(true);
    setEditorStatusMsg('');
    const draft = await loadAdminDraftContent();
    if (draft) {
      setSiteContent(draft);
      setEditorDirty(false);
    }
  }, [isVerifiedAdmin]);

  const handleEditorContentChange = useCallback((next: SiteContentPayload) => {
    setSiteContent(next);
    setEditorDirty(true);
    setEditorStatusMsg('');
  }, []);

  const handleSaveDraft = useCallback(async () => {
    if (!isVerifiedAdmin || !user?.email) return;
    setEditorSaving(true);
    setEditorStatusMsg('');
    try {
      await saveDraftSiteContent(siteContent, user.email);
      setEditorDirty(false);
      setEditorStatusMsg('Rascunho salvo');
    } catch {
      setEditorStatusMsg('Erro ao salvar rascunho');
    } finally {
      setEditorSaving(false);
    }
  }, [isVerifiedAdmin, user, siteContent]);

  const handlePublishContent = useCallback(
    async (message: string) => {
      if (!isVerifiedAdmin || !user?.email) return;
      setEditorPublishing(true);
      setEditorStatusMsg('');
      try {
        await publishSiteContent(siteContent, user.email, message);
        setEditorDirty(false);
        setEditorStatusMsg('Publicado no site!');
      } catch {
        setEditorStatusMsg('Erro ao publicar');
      } finally {
        setEditorPublishing(false);
      }
    },
    [isVerifiedAdmin, user, siteContent]
  );

  const handleResetSiteContent = useCallback(async () => {
    if (!isVerifiedAdmin) return;
    await resetAllSiteContent();
    setSiteContent(DEFAULT_SITE_CONTENT);
    setSelectedBlockId(null);
    setEditorDirty(false);
    setEditorStatusMsg('Padrão restaurado');
  }, [isVerifiedAdmin]);

  const handleBlockMove = useCallback(
    (id: string, dir: 'up' | 'down') => {
      const pageIndices = siteContent.customBlocks
        .map((b, i) => (b.page === route ? i : -1))
        .filter((i) => i >= 0);
      const currentPos = pageIndices.findIndex(
        (globalIdx) => siteContent.customBlocks[globalIdx].id === id
      );
      if (currentPos < 0) return;
      const targetPos = dir === 'up' ? currentPos - 1 : currentPos + 1;
      if (targetPos < 0 || targetPos >= pageIndices.length) return;
      const next = [...siteContent.customBlocks];
      const a = pageIndices[currentPos];
      const b = pageIndices[targetPos];
      [next[a], next[b]] = [next[b], next[a]];
      handleEditorContentChange({ ...siteContent, customBlocks: next });
    },
    [siteContent, route, handleEditorContentChange]
  );

  const handleBlockDuplicate = useCallback(
    (id: string) => {
      const target = siteContent.customBlocks.find((b) => b.id === id);
      if (!target) return;
      const copy = {
        ...target,
        id: `blk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        title: `${target.title} (cópia)`.slice(0, 160),
        items: target.items ? target.items.map((i) => ({ ...i })) : undefined,
      };
      const idx = siteContent.customBlocks.findIndex((b) => b.id === id);
      const next = [...siteContent.customBlocks];
      next.splice(idx + 1, 0, copy);
      handleEditorContentChange({ ...siteContent, customBlocks: next });
      setSelectedBlockId(copy.id);
    },
    [siteContent, handleEditorContentChange]
  );

  const handleBlockToggleVisible = useCallback(
    (id: string) => {
      handleEditorContentChange({
        ...siteContent,
        customBlocks: siteContent.customBlocks.map((b) =>
          b.id === id ? { ...b, visible: !b.visible } : b
        ),
      });
    },
    [siteContent, handleEditorContentChange]
  );

  const handleBlockDelete = useCallback(
    (id: string) => {
      handleEditorContentChange({
        ...siteContent,
        customBlocks: siteContent.customBlocks.filter((b) => b.id !== id),
      });
      if (selectedBlockId === id) setSelectedBlockId(null);
    },
    [siteContent, selectedBlockId, handleEditorContentChange]
  );

  // Resolved effective content (published/draft overrides merged cleanly over i18n defaults)
  const ov = siteContent.overrides;
  const effectiveBannerUrl = sanitizeHref(ov.bannerImageUrl) || DOCTOR_BANNER_IMAGE;
  const effectivePortraitUrl = sanitizeHref(ov.heroPortraitUrl) || DOCTOR_AVATAR_IMAGE;
  const effectiveWhatsappUrl = sanitizeHref(ov.whatsappUrl) || WHATSAPP_URL;
  const effectiveInstagramUrl = sanitizeHref(ov.instagramUrl) || INSTAGRAM_URL;
  const effectiveFacebookUrl = sanitizeHref(ov.facebookUrl) || FACEBOOK_URL;
  const effectivePhone = ov.contactPhone || '(32) 3228-9999';
  const effectiveEmail = ov.contactEmail || 'cmrb@cmrbjf.com.br';

  const navigate = useCallback((nextRoute: RoutePath) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Browser back/forward navigation support
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update browser tab title per page
  useEffect(() => {
    const pageTitles: Record<RoutePath, string> = {
      '/': 'Dr. José Roberto Maranhas Júnior | Ortopedia e Traumatologia',
      '/sobre/quem-sou': `${t.nav.aboutStory} | Dr. José Roberto Maranhas Júnior`,
      '/sobre/experiencia': `${t.nav.aboutTeam} | Dr. José Roberto Maranhas Júnior`,
      '/sobre/locais': `${t.nav.aboutLocations} | Dr. José Roberto Maranhas Júnior`,
      '/sobre/tour-360': `${t.nav.aboutTour} | Dr. José Roberto Maranhas Júnior`,
      '/servicos': `${t.nav.services} | Dr. José Roberto Maranhas Júnior`,
      '/agendamento': `${t.nav.bookCta} | Dr. José Roberto Maranhas Júnior`,
      '/depoimentos': `${t.nav.testimonials} | Dr. José Roberto Maranhas Júnior`,
      '/contato': `${t.nav.contact} | Dr. José Roberto Maranhas Júnior`,
      '/privacidade': 'Política de Privacidade | Dr. José Roberto Maranhas Júnior',
      '/cookies': 'Política de Cookies | Dr. José Roberto Maranhas Júnior',
    };
    document.title = pageTitles[route];
  }, [route, t]);

  // Sync Firebase auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsub;
  }, []);

  // Sync cookie consent externalMedia choice
  useEffect(() => {
    const onConsentUpdate = () => {
      const saved = getSavedCookiePreferences();
      setExternalMediaAllowed(saved ? saved.externalMedia : true);
    };
    window.addEventListener(COOKIE_CONSENT_EVENT, onConsentUpdate);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsentUpdate);
  }, []);

  // Listen for Google Maps Platform quota / auth exhaustion events
  useEffect(() => {
    const onQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Light-first Dark Mode sync (manual override or Auto)
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark =
        themeMode === 'dark' || (themeMode === 'auto' && media.matches);
      root.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();
    try {
      window.localStorage.setItem('mr_theme_v2', themeMode);
    } catch {
      // Ignore storage errors
    }

    if (themeMode === 'auto') {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
    return undefined;
  }, [themeMode]);

  // Sync Accessibility preferences on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = contrast;
    root.dataset.fontScale = fontScale;
    root.dataset.spacing = spacing;
    root.lang = lang === 'pt' ? 'pt-BR' : lang;
    try {
      window.localStorage.setItem('mr_lang', lang);
      window.localStorage.setItem('mr_contrast', contrast);
      window.localStorage.setItem('mr_font', fontScale);
      window.localStorage.setItem('mr_spacing', spacing);
    } catch {
      // Ignore storage errors
    }
  }, [lang, contrast, fontScale, spacing]);

  // Lightweight update check
  useEffect(() => {
    let active = true;
    async function checkUpdates() {
      try {
        const res = await fetch('/api/version');
        if (res.ok) {
          const data = (await res.json()) as { version?: string };
          if (active && data.version && data.version !== APP_LOCAL_VERSION) {
            setUpdateAvailable({
              version: data.version,
              message: 'Nova atualização disponível no servidor.',
            });
            return;
          }
        }
      } catch {
        // Ignore offline error
      }

      try {
        const snap = await getDoc(doc(db, 'site_meta', 'current'));
        if (active && snap.exists()) {
          const data = snap.data();
          const remoteVer = String(data.version || '');
          if (remoteVer && remoteVer !== APP_LOCAL_VERSION) {
            setUpdateAvailable({
              version: remoteVer,
              message: String(data.message || ''),
            });
          }
        }
      } catch {
        // Ignore if site_meta doc hasn't been created yet
      }
    }
    checkUpdates();
    const interval = window.setInterval(checkUpdates, 300000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkUpdates();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Voice navigation routed across independent pages
  const handleVoiceCommand = useCallback(
    (raw: string) => {
      const cmd = raw.toLowerCase();
      if (/(in[íi]cio|home|accueil)/.test(cmd)) navigate('/');
      else if (/(quem sou|hist[óo]ria|story|histoire|who am i|qui suis)/.test(cmd))
        navigate('/sobre/quem-sou');
      else if (/(experi[êe]ncia|40|tupi|trajet[óo]ria|equipe|team)/.test(cmd))
        navigate('/sobre/experiencia');
      else if (/(onde|locais|hospital|unimed|atuo)/.test(cmd)) navigate('/sobre/locais');
      else if (/(sobre|about|acerca|propos)/.test(cmd)) navigate('/sobre/quem-sou');
      else if (/(servi[çc]|service)/.test(cmd)) navigate('/servicos');
      else if (/(tour|360|visite|cl[íi]nica)/.test(cmd)) navigate('/sobre/tour-360');
      else if (/(agend|book|rdv|consulta|hor[áa]rio)/.test(cmd)) navigate('/agendamento');
      else if (/(depoiment|testimon|t[ée]moign)/.test(cmd)) navigate('/depoimentos');
      else if (/(contato|contact)/.test(cmd)) navigate('/contato');
      else if (/(privacidade|privacy|lgpd)/.test(cmd)) navigate('/privacidade');
      else if (/(cookie)/.test(cmd)) navigate('/cookies');
      else if (/(topo|top|arriba|haut)/.test(cmd))
        window.scrollTo({ top: 0, behavior: 'smooth' });
      else if (/(escuro|dark|oscuro|sombre)/.test(cmd)) setThemeMode('dark');
      else if (/(claro|light|clair)/.test(cmd)) setThemeMode('light');
      else if (/(chat|assistente|ajuda|help)/.test(cmd)) setChatOpen(true);
      else if (/(admin|painel)/.test(cmd)) setAdminOpen(true);
    },
    [navigate]
  );

  // Horizontal swipe gesture switches between pages on touch devices
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!gestureEnabled) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('#tour-360, input, textarea, select')) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!gestureEnabled || !touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) < 90 || Math.abs(dx) < Math.abs(dy) * 1.8) return;

    const currentIdx = SWIPE_PAGE_ORDER.indexOf(route);
    if (currentIdx === -1) return;
    if (dx < 0 && currentIdx < SWIPE_PAGE_ORDER.length - 1) {
      navigate(SWIPE_PAGE_ORDER[currentIdx + 1]);
    } else if (dx > 0 && currentIdx > 0) {
      navigate(SWIPE_PAGE_ORDER[currentIdx - 1]);
    }
  };

  const bookService = (id: ServiceId) => {
    setPreselectedService(id);
    setActiveServiceModal(null);
    navigate('/agendamento');
  };

  const serviceList: ServiceId[] = ['consultation', 'knee', 'fracture', 'spine'];

  return (
    <div
      className={`min-h-screen flex flex-col bg-white dark:bg-[#081520] text-[#1F2937] dark:text-[#EDF3F7] transition-colors duration-200 ${
        editorActive ? 'pt-14' : ''
      }`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        t={t}
        lang={lang}
        currentRoute={route}
        onChangeLang={setLang}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {/* ==================== PAGE: INÍCIO (/) ==================== */}
        {route === '/' && (
          <>
            {siteContent.visibility.showParallaxBanner && (
              <ParallaxHeroBanner
                imageUrl={effectiveBannerUrl}
                defaultMode={ov.heroMediaMode || 'video'}
                lang={lang}
                editorActive={editorActive}
              />
            )}
            <section
              id="cuidado-ortopedico"
              className="relative overflow-hidden bg-gradient-to-br from-white via-[#F4F9FC] to-[#E3F0F7] dark:from-[#072638] dark:via-[#0B1E2D] dark:to-[#081520] border-b border-[#0B3954]/8 dark:border-white/10 scroll-mt-20"
            >
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-6 pb-14 md:pt-8 md:pb-20">
                {/* Country Flags Bar */}
                <div className="flex items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#0B3954] dark:text-[#D4B46A]">
                    <span
                      className="hidden sm:inline-block w-8 h-px bg-[#B89242]"
                      aria-hidden="true"
                    />
                    <Stethoscope className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{ov.heroKicker || t.hero.kicker}</span>
                  </div>

                  <div
                    aria-label="Idiomas / Languages"
                    className="flex items-center gap-1.5 bg-white/90 dark:bg-white/10 backdrop-blur-sm border border-[#0B3954]/10 dark:border-white/15 rounded-lg px-2 py-1"
                  >
                    {(['pt', 'en', 'es', 'fr'] as Language[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        title={TRANSLATIONS[code].langName}
                        aria-label={TRANSLATIONS[code].langName}
                        className={`p-1 rounded transition-opacity cursor-pointer ${
                          lang === code
                            ? 'opacity-100 ring-1 ring-[#087E8B] bg-[#E8F2F8] dark:bg-white/15'
                            : 'opacity-55 hover:opacity-100'
                        }`}
                      >
                        <FlagIcon lang={code} className="w-5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Split Hero Grid */}
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                    <div className="space-y-3">
                      <h1 className="text-[clamp(2.25rem,4.5vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-[#0B3954] dark:text-white text-balance">
                        {ov.heroTitleLine1 || t.hero.titleLine1}{' '}
                        <span className="font-display italic font-semibold text-[#087E8B] dark:text-[#BFD7EA] block">
                          {ov.heroTitleEmphasis || t.hero.titleEmphasis}
                        </span>
                      </h1>
                      <div className="flex items-start gap-2.5 text-sm sm:text-base text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed max-w-xl">
                        <HeartHandshake
                          className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-1"
                          strokeWidth={1.65}
                          aria-hidden="true"
                        />
                        <p>{ov.heroSubtitle || t.hero.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => navigate('/agendamento')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        {ov.heroPrimaryCta || t.hero.primaryCta}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/sobre/tour-360')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white dark:bg-white/10 hover:bg-[#F4F9FC] dark:hover:bg-white/15 text-[#0B3954] dark:text-white border border-[#0B3954]/15 dark:border-white/15 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Play className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A]" />
                        {ov.heroSecondaryCta || t.hero.secondaryCta}
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-5 pt-6 border-t border-[#0B3954]/10 dark:border-white/10">
                      <div>
                        <Stethoscope className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] mb-2" />
                        <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                          {t.hero.pillar1Title}
                        </h2>
                        <p className="text-[11px] text-[#1F2937]/70 dark:text-[#CBD9E4] mt-0.5 leading-snug">
                          {t.hero.pillar1Desc}
                        </p>
                      </div>
                      <div>
                        <ShieldCheck className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] mb-2" />
                        <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                          {t.hero.pillar2Title}
                        </h2>
                        <p className="text-[11px] text-[#1F2937]/70 dark:text-[#CBD9E4] mt-0.5 leading-snug">
                          {t.hero.pillar2Desc}
                        </p>
                      </div>
                      <div>
                        <Building2 className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] mb-2" />
                        <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                          {t.hero.pillar3Title}
                        </h2>
                        <p className="text-[11px] text-[#1F2937]/70 dark:text-[#CBD9E4] mt-0.5 leading-snug">
                          {t.hero.pillar3Desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 relative">
                    <div className="h-full min-h-[320px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#0B3954]/10 dark:border-white/15 bg-[#BFD7EA]/30 shadow-md relative">
                      <img
                        src={effectivePortraitUrl}
                        alt="Dr. José Roberto Maranhas Júnior — Ortopedista e Traumatologista"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[50%_20%]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B3954]/65 via-[#0B3954]/20 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <a
                          href="/"
                          onClick={(e) => {
                            e.preventDefault();
                            navigate('/');
                          }}
                          aria-label="Dr. José Roberto Maranhas — Início"
                          className="inline-block"
                        >
                          <BrandLogo forceWhite className="h-10 sm:h-12" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Page Navigation Cards on Home */}
            {siteContent.visibility.showQuickCards && (
            <section className="py-16 md:py-20 bg-white dark:bg-[#081520]">
              <div className="max-w-[1200px] mx-auto px-5 md:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    {
                      route: '/servicos' as RoutePath,
                      icon: Stethoscope,
                      title: t.nav.services,
                      desc: t.services.items.consultation.short,
                    },
                    {
                      route: '/sobre/tour-360' as RoutePath,
                      icon: Play,
                      title: t.nav.aboutTour,
                      desc: t.tour.stations.reception.desc,
                    },
                    {
                      route: '/agendamento' as RoutePath,
                      icon: Calendar,
                      title: t.nav.bookCta,
                      desc: t.booking.mon,
                    },
                    {
                      route: '/sobre/locais' as RoutePath,
                      icon: Building2,
                      title: t.nav.aboutLocations,
                      desc: 'Centro Médico Rio Branco & Hospital Unimed',
                    },
                  ].map(({ route: path, icon: Icon, title, desc }) => (
                    <button
                      key={path}
                      type="button"
                      onClick={() => navigate(path)}
                      className="group text-left bg-[#F4F9FC] dark:bg-[#0F2333] hover:bg-white dark:hover:bg-[#142D42] border border-[#0B3954]/10 dark:border-white/10 hover:border-[#087E8B] rounded-2xl p-6 transition-all cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-[#0B3954]/10 dark:border-white/10 flex items-center justify-center text-[#087E8B] dark:text-[#D4B46A]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-semibold text-[#0B3954] dark:text-white">
                          {title}
                        </h3>
                        <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
                          {desc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A]">
                        Acessar página
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
            )}

            {/* Orthopedics & Traumatology FAQ on Home */}
            <FaqSection
              lang={lang}
              whatsappUrl={effectiveWhatsappUrl}
              onNavigate={navigate}
            />
          </>
        )}

        {/* ==================== PAGE: SERVIÇOS (/servicos) ==================== */}
        {route === '/servicos' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.services}
              onHome={() => navigate('/')}
            />
            <section className="py-16 md:py-20 bg-white dark:bg-[#0B1E2D]">
              <div className="max-w-[1200px] mx-auto px-5 md:px-8">
                <div className="max-w-2xl mb-12 space-y-3">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A]">
                    <Stethoscope className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{t.nav.services}</span>
                  </p>
                  <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0B3954] dark:text-white leading-tight text-balance">
                    {t.services.heading}{' '}
                    <span className="text-[#087E8B] dark:text-[#BFD7EA]">
                      {t.services.headingAccent}
                    </span>
                  </h1>
                  <p className="text-sm md:text-base text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
                    {t.services.subheading}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {serviceList.map((id) => {
                    const svc = t.services.items[id];
                    const SvcIcon =
                      id === 'consultation'
                        ? Stethoscope
                        : id === 'knee'
                          ? Activity
                          : id === 'fracture'
                            ? Bone
                            : Spline;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveServiceModal(id)}
                        className="group flex flex-col rounded-2xl overflow-hidden text-left border border-[#0B3954]/10 dark:border-white/10 bg-white dark:bg-[#0F2333] hover:border-[#087E8B]/50 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="relative h-64 w-full overflow-hidden bg-[#E8F2F8]">
                          <img
                            src={SERVICE_IMAGES[id]}
                            alt={svc.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between p-5 space-y-3">
                          <div className="space-y-1.5">
                            <h2 className="inline-flex items-start gap-2 text-base font-semibold text-[#0B3954] dark:text-white leading-snug">
                              <SvcIcon
                                className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-1"
                                strokeWidth={1.65}
                                aria-hidden="true"
                              />
                              <span>{svc.title}</span>
                            </h2>
                            <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
                              {svc.short}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A]">
                            {t.services.learnMore}
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <SimulatorGallery
              lang={lang}
              onChangeLang={setLang}
              onBookConsultation={() => navigate('/agendamento')}
              externalMediaAllowed={externalMediaAllowed}
            />
          </>
        )}

        {/* ==================== PAGE: QUEM SOU? (/sobre/quem-sou) ==================== */}
        {route === '/sobre/quem-sou' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.aboutStory}
              onHome={() => navigate('/')}
            />
            <WhoAmIPage lang={lang} t={t} onNavigate={navigate} />
          </>
        )}

        {/* ==================== PAGE: 40 ANOS DE EXPERIÊNCIA (/sobre/experiencia) ==================== */}
        {route === '/sobre/experiencia' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.aboutTeam}
              onHome={() => navigate('/')}
            />
            <ExperiencePage lang={lang} t={t} onNavigate={navigate} />
          </>
        )}

        {/* ==================== PAGE: ONDE ATUO (/sobre/locais) ==================== */}
        {route === '/sobre/locais' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.aboutLocations}
              onHome={() => navigate('/')}
            />
            <WhereIPracticePage
              lang={lang}
              t={t}
              onNavigate={navigate}
              externalMediaAllowed={externalMediaAllowed}
            />
          </>
        )}

        {/* ==================== PAGE: TOUR 360º (/sobre/tour-360) ==================== */}
        {route === '/sobre/tour-360' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.aboutTour}
              onHome={() => navigate('/')}
            />
            <Tour360Section t={t} />
          </>
        )}

        {/* ==================== PAGE: AGENDAMENTO (/agendamento) ==================== */}
        {route === '/agendamento' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.bookCta}
              onHome={() => navigate('/')}
            />
            <BookingSection t={t} preselectedService={preselectedService} />
          </>
        )}

        {/* ==================== PAGE: DEPOIMENTOS (/depoimentos) ==================== */}
        {route === '/depoimentos' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.testimonials}
              onHome={() => navigate('/')}
            />
            <TestimonialsSection t={t} />
          </>
        )}

        {/* ==================== PAGE: CONTATO (/contato) ==================== */}
        {route === '/contato' && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={t.nav.contact}
              onHome={() => navigate('/')}
            />
            <section className="py-16 md:py-20 bg-[#F4F9FC] dark:bg-[#072638] min-h-[65vh]">
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
                <div className="grid lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A]">
                      <PhoneCall className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{t.contact.kicker}</span>
                    </p>
                    <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#0B3954] dark:text-white leading-tight">
                      {t.contact.title}
                    </h1>
                    <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
                      {t.contact.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={effectiveWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5B] text-white text-sm font-semibold transition-colors"
                      >
                        <i className="bi bi-whatsapp text-base leading-none" aria-hidden="true" />
                        {t.contact.whatsappBtn}
                      </a>
                      <a
                        href={effectiveInstagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white dark:bg-white/10 border border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white text-sm font-semibold hover:border-[#087E8B] transition-colors"
                      >
                        <i className="bi bi-instagram text-base leading-none text-[#087E8B] dark:text-[#D4B46A]" aria-hidden="true" />
                        @maranhasjr
                      </a>
                      <a
                        href={CMRB_SITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white dark:bg-white/10 border border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white text-sm font-semibold hover:border-[#087E8B] transition-colors"
                      >
                        <Building2 className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        {t.contact.cmrbLink}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-6 space-y-2">
                      <MapPin className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
                      <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                        {t.contact.addressLabel}
                      </h2>
                      <p className="text-xs text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
                        Av. Barão do Rio Branco, 1034 – Centro
                        <br />
                        Juiz de Fora - MG · CEP 36035-000
                      </p>
                    </div>

                    <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-6 space-y-2">
                      <Phone className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
                      <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                        {t.contact.phoneLabel}
                      </h2>
                      <a
                        href={`tel:${effectivePhone.replace(/[^\d+]/g, '')}`}
                        className="block text-sm font-semibold text-[#0B3954] dark:text-white tabular-nums hover:text-[#087E8B]"
                      >
                        {effectivePhone}
                      </a>
                      <p className="text-[11px] text-[#1F2937]/65 dark:text-[#BFD7EA]">
                        {t.contact.unimedLabel}: {t.contact.unimedValue}
                      </p>
                    </div>

                    <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-6 space-y-2">
                      <Mail className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
                      <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                        {t.contact.emailLabel}
                      </h2>
                      <a
                        href={`mailto:${effectiveEmail}`}
                        className="block text-xs text-[#1F2937]/85 dark:text-[#CBD9E4] hover:text-[#087E8B]"
                      >
                        {effectiveEmail}
                      </a>
                    </div>

                    <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-6 space-y-2">
                      <Clock className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
                      <h2 className="text-xs font-semibold text-[#0B3954] dark:text-white">
                        {t.contact.hoursLabel}
                      </h2>
                      <p className="text-[11px] text-[#1F2937]/80 dark:text-[#CBD9E4] tabular-nums leading-relaxed">
                        {t.booking.mon}
                        <br />
                        {t.booking.tueThu}
                        <br />
                        {t.booking.wedFri}
                      </p>
                    </div>
                  </div>
                </div>

                <ClinicGoogleMap
                  lang={lang}
                  variant="contact"
                  defaultLocation="cmrb"
                  externalMediaAllowed={externalMediaAllowed}
                />
              </div>
            </section>
          </>
        )}

        {/* ==================== PAGES: PRIVACIDADE & COOKIES ==================== */}
        {(route === '/privacidade' || route === '/cookies') && (
          <>
            <PageBreadcrumb
              homeLabel={t.nav.home}
              currentLabel={
                route === '/privacidade' ? 'Política de Privacidade' : 'Política de Cookies'
              }
              onHome={() => navigate('/')}
            />
            <PrivacyAndCookiesPage
              mode={route === '/privacidade' ? 'privacy' : 'cookies'}
              lang={lang}
              phone={effectivePhone}
              email={effectiveEmail}
              onNavigate={navigate}
            />
          </>
        )}

        {/* Custom Editable Page Blocks (Elementor-style) */}
        <CustomBlocksRenderer
          blocks={siteContent.customBlocks}
          currentRoute={route}
          editorActive={editorActive}
          selectedBlockId={selectedBlockId}
          onSelectBlock={setSelectedBlockId}
          onMoveBlock={handleBlockMove}
          onDuplicateBlock={handleBlockDuplicate}
          onToggleVisible={handleBlockToggleVisible}
          onDeleteBlock={handleBlockDelete}
          onNavigate={navigate}
        />

        {/* Instagram Feed Embed on All Pages */}
        {siteContent.visibility.showInstagramFeed && externalMediaAllowed && (
          <InstagramWidget lang={lang} routeKey={route} />
        )}
      </main>

      {/* QUIET CLEAN LIGHT FOOTER */}
      <footer className="bg-white dark:bg-[#081520] text-[#1F2937] dark:text-white/85 py-10 border-t border-[#0B3954]/10 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              aria-label="Dr. José Roberto Maranhas — Voltar para o início"
              title="Voltar para o início"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <BrandLogo className="h-9 sm:h-10" />
            </a>
            <p className="inline-flex items-start gap-2 text-[#1F2937]/65 dark:text-[#BFD7EA]/80 text-center md:text-left">
              <ShieldCheck className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-0.5 hidden md:inline" strokeWidth={1.65} aria-hidden="true" />
              <span>{t.footer.disclaimer}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <nav aria-label="Redes sociais" className="flex items-center gap-4">
              <a
                href={effectiveInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @maranhasjr"
                title="Instagram"
                className="inline-flex items-center gap-1.5 text-[#0B3954] dark:text-[#BFD7EA] hover:text-[#087E8B] dark:hover:text-white font-semibold transition-colors whitespace-nowrap"
              >
                <i className="bi bi-instagram text-base leading-none text-[#087E8B] dark:text-[#D4B46A]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={effectiveFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Dr. José Roberto Maranhas"
                title="Facebook"
                className="inline-flex items-center gap-1.5 text-[#0B3954] dark:text-[#BFD7EA] hover:text-[#087E8B] dark:hover:text-white font-semibold transition-colors whitespace-nowrap"
              >
                <i className="bi bi-facebook text-base leading-none text-[#087E8B] dark:text-[#D4B46A]" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={effectiveWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp (32) 3228-9999"
                title="WhatsApp"
                className="inline-flex items-center gap-1.5 text-[#0B3954] dark:text-[#BFD7EA] hover:text-[#25D366] dark:hover:text-[#25D366] font-semibold transition-colors whitespace-nowrap"
              >
                <i className="bi bi-whatsapp text-base leading-none text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </nav>
            <span className="hidden sm:inline-block h-4 w-px bg-[#0B3954]/15 dark:bg-white/15" aria-hidden="true" />
            <span className="text-[#1F2937]/60 dark:text-[#BFD7EA]/70">
              © 2026 {t.footer.rights}
            </span>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#087E8B] dark:text-[#D4B46A] hover:text-[#0B3954] dark:hover:text-white font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              {t.footer.adminPortal}
            </button>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 mt-5 pt-4 border-t border-[#0B3954]/8 dark:border-white/10 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-x-5 gap-y-2 text-[11px] text-[#1F2937]/65 dark:text-[#BFD7EA]/75">
          <p className="inline-flex items-center gap-1.5">
            <span>Feito com</span>
            <span className="text-[#087E8B] dark:text-[#14B8A6] text-xs leading-none" aria-label="amor">
              &#x2661;
            </span>
            <span>por</span>
            <a
              href="https://abautos.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B3954] dark:text-white hover:text-[#087E8B] dark:hover:text-[#14B8A6] transition-colors underline underline-offset-2"
            >
              Abautos AI
            </a>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href="/privacidade"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacidade');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#087E8B] dark:hover:text-[#D4B46A] transition-colors font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
              <span>Política de Privacidade</span>
            </a>
            <a
              href="/cookies"
              onClick={(e) => {
                e.preventDefault();
                navigate('/cookies');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#087E8B] dark:hover:text-[#D4B46A] transition-colors font-medium"
            >
              <Cookie className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
              <span>Política de Cookies</span>
            </a>
            <button
              type="button"
              onClick={() => setCookieSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-[#087E8B] dark:hover:text-[#D4B46A] transition-colors font-medium cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
              <span>Preferências de Cookies</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      {activeServiceModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-5"
          onClick={() => setActiveServiceModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white dark:bg-[#0B1E2D] border border-[#0B3954]/15 dark:border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="relative h-52">
              <img
                src={SERVICE_IMAGES[activeServiceModal]}
                alt={t.services.items[activeServiceModal].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3954]/75 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                aria-label={t.services.closeModal}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#0B3954] hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="absolute bottom-4 left-6 right-6 font-display text-2xl font-semibold text-white">
                {t.services.items[activeServiceModal].title}
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-2.5 text-sm text-[#1F2937]/85 dark:text-[#CBD9E4] leading-relaxed">
                <FileText className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-1" strokeWidth={1.65} aria-hidden="true" />
                <p>{t.services.items[activeServiceModal].description}</p>
              </div>
              <ul className="space-y-2">
                {t.services.items[activeServiceModal].highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-sm text-[#0B3954] dark:text-[#E5EDF2]"
                  >
                    <Check className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#0B3954]/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveServiceModal(null)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#1F2937] dark:text-[#CBD9E4] hover:bg-[#0B3954]/5 cursor-pointer"
                >
                  {t.services.closeModal}
                </button>
                <button
                  type="button"
                  onClick={() => bookService(activeServiceModal)}
                  className="px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.services.bookSpecialty}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Accessibility, Flags, Voice Navigation, Scroll % & Update Arrow */}
      <AccessibilityHub
        t={t}
        lang={lang}
        onChangeLang={setLang}
        themeMode={themeMode}
        onChangeTheme={setThemeMode}
        contrast={contrast}
        onChangeContrast={setContrast}
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
        spacing={spacing}
        onChangeSpacing={setSpacing}
        onVoiceCommand={handleVoiceCommand}
        gestureEnabled={gestureEnabled}
        onToggleGesture={setGestureEnabled}
        updateAvailable={updateAvailable}
        onApplyUpdate={() => window.location.reload()}
      />

      {/* Floating WhatsApp (ABOVE) + AI Conversational Agent */}
      <ChatWidget
        t={t}
        lang={lang}
        isOpen={chatOpen}
        onToggle={setChatOpen}
      />

      {/* Floating Admin Quick-Edit Pill (visible ONLY to signed-in verified admin) */}
      {isVerifiedAdmin && !editorActive && (
        <button
          type="button"
          onClick={openVisualEditor}
          aria-label="Abrir editor visual do site"
          className="fixed bottom-20 left-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B3954] hover:bg-[#087E8B] text-white text-xs font-semibold shadow-xl border border-white/20 transition-colors cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5 text-[#D4B46A]" />
          Editar Site
        </button>
      )}

      {/* Elementor-style Visual Editor Overlay */}
      <VisualEditor
        active={editorActive && isVerifiedAdmin}
        currentRoute={route}
        content={siteContent}
        dirty={editorDirty}
        saving={editorSaving}
        publishing={editorPublishing}
        statusMsg={editorStatusMsg}
        selectedBlockId={selectedBlockId}
        onSelectBlock={setSelectedBlockId}
        onChangeContent={handleEditorContentChange}
        onNavigate={navigate}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublishContent}
        onResetDefaults={handleResetSiteContent}
        onClose={() => {
          setEditorActive(false);
          setSelectedBlockId(null);
        }}
      />

      {/* Firebase-Protected Admin Panel */}
      <AdminPanel
        t={t}
        user={user}
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onOpenVisualEditor={openVisualEditor}
      />

      {/* LGPD Cookie Consent Banner & Preferences Modal */}
      {!introOpen && (
        <CookieConsentBanner
          lang={lang}
          forceOpen={cookieSettingsOpen}
          onClose={() => setCookieSettingsOpen(false)}
          onNavigate={(r) => {
            setCookieSettingsOpen(false);
            navigate(r);
          }}
        />
      )}

      {/* Fullscreen Intro Video Loading Splash */}
      {introOpen && !editorActive && (
        <IntroVideoOverlay
          lang={lang}
          onDismiss={() => setIntroOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ClinicApp />
    </ErrorBoundary>
  );
}
