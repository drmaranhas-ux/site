import { useState, useRef, useEffect, type ReactNode, type MouseEvent as ReactMouseEvent } from 'react';
import {
  Award,
  Calendar,
  CalendarDays,
  ChevronDown,
  Clock,
  Home,
  LocateFixed,
  MapPin,
  Menu,
  MessageSquareQuote,
  Phone,
  Stethoscope,
  UserCheck,
  UserRound,
  X,
} from 'lucide-react';
import type { Language, Translations } from '../lib/i18n';
import { FlagIcon } from './CountryFlags';
import { BrandLogo } from './BrandLogo';

export type RoutePath =
  | '/'
  | '/sobre/quem-sou'
  | '/sobre/experiencia'
  | '/sobre/locais'
  | '/sobre/tour-360'
  | '/servicos'
  | '/agendamento'
  | '/depoimentos'
  | '/contato'
  | '/privacidade'
  | '/cookies';

interface HeaderProps {
  t: Translations;
  lang: Language;
  currentRoute: RoutePath;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: RoutePath) => void;
}

interface MenuIconButtonProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  expandedForce?: boolean;
  trailing?: ReactNode;
  ariaExpanded?: boolean;
  ariaHasPopup?: 'menu';
  onClick: () => void;
}

function MenuIconButton({
  icon,
  label,
  active = false,
  expandedForce = false,
  trailing,
  ariaExpanded,
  ariaHasPopup,
  onClick,
}: MenuIconButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isExpanded = hovered || active || expandedForce;
  const labelWidth = Math.max(label.length * 8 + (trailing ? 22 : 6), 54);

  const handlePress = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (window.innerWidth < 640) {
      e.preventDefault();
      setShowTooltip(true);
      if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
      tooltipTimeout.current = setTimeout(() => setShowTooltip(false), 1200);
    }
    onClick();
  };

  useEffect(() => {
    return () => {
      if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={handlePress}
      className={`group relative flex items-center rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] cursor-pointer min-w-[42px] min-h-[42px] justify-center sm:justify-start px-0 sm:px-2.5 py-1 overflow-visible ${
        active
          ? 'border-[#087E8B] bg-[#087E8B] text-white font-semibold shadow-sm dark:border-[#14B8A6] dark:bg-[#087E8B] dark:text-white'
          : 'border-[#087E8B]/20 dark:border-transparent bg-white dark:bg-[#081520] text-[#0B3954] dark:text-[#9FD8DF] hover:border-[#087E8B]/45 hover:text-[#087E8B] dark:hover:text-white hover:bg-[#E6F6F8] dark:hover:bg-[#087E8B]/25'
      }`}
    >
      {/* Mobile tooltip */}
      <span
        className={`sm:hidden absolute -top-8 left-1/2 -translate-x-1/2 bg-[#087E8B] dark:bg-[#14B8A6] text-white dark:text-[#061826] text-[11px] font-semibold rounded-md px-2 py-0.5 shadow transition-opacity duration-200 pointer-events-none z-20 whitespace-nowrap ${
          showTooltip ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {label}
      </span>

      <span className="flex items-center justify-center w-8 h-8 shrink-0">
        {icon}
      </span>

      <span
        className={`hidden sm:inline-flex items-center gap-1 text-xs font-semibold tracking-[0.02em] whitespace-nowrap pointer-events-none overflow-hidden transition-all duration-300 ${
          isExpanded ? 'opacity-100 ml-1 pr-1' : 'opacity-0 ml-0 pr-0'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          maxWidth: isExpanded ? `${labelWidth}px` : '0px',
        }}
      >
        <span>{label}</span>
        {trailing}
      </span>
    </button>
  );
}

const HEADER_LOCALE_MAP: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
};

const GEO_COPY: Record<
  Language,
  {
    defaultPlace: string;
    detectCta: string;
    detecting: string;
    denied: string;
    clearTitle: string;
  }
> = {
  pt: {
    defaultPlace: 'Juiz de Fora, MG',
    detectCta: 'Usar minha localização',
    detecting: 'Localizando...',
    denied: 'Juiz de Fora, MG (GPS não autorizado)',
    clearTitle: 'Voltar para localização da clínica',
  },
  en: {
    defaultPlace: 'Juiz de Fora, MG',
    detectCta: 'Use my location',
    detecting: 'Locating...',
    denied: 'Juiz de Fora, MG (GPS unavailable)',
    clearTitle: 'Reset to clinic location',
  },
  es: {
    defaultPlace: 'Juiz de Fora, MG',
    detectCta: 'Usar mi ubicación',
    detecting: 'Ubicando...',
    denied: 'Juiz de Fora, MG (GPS no autorizado)',
    clearTitle: 'Volver a la ubicación de la clínica',
  },
  fr: {
    defaultPlace: 'Juiz de Fora, MG',
    detectCta: 'Utiliser ma position',
    detecting: 'Localisation...',
    denied: 'Juiz de Fora, MG (GPS indisponible)',
    clearTitle: 'Revenir à l’adresse du cabinet',
  },
};

function formatGeoCoords(lat: number, lng: number): string {
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lng >= 0 ? 'E' : 'O';
  return `${Math.abs(lat).toFixed(4)}° ${ns}, ${Math.abs(lng).toFixed(4)}° ${ew}`;
}

export function Header({
  t,
  lang,
  currentRoute,
  onChangeLang,
  onNavigate,
}: HeaderProps) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());
  const [geoCoords, setGeoCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'loading' | 'ready' | 'denied'>('idle');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const requestUserLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus('denied');
      return;
    }
    setGeoStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGeoStatus('ready');
      },
      () => {
        setGeoStatus('denied');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  };

  // Silently read geolocation only if user already granted browser permission previously
  useEffect(() => {
    let active = true;
    if (typeof navigator === 'undefined' || !navigator.permissions?.query) return;
    navigator.permissions
      .query({ name: 'geolocation' })
      .then((perm) => {
        if (active && perm.state === 'granted') {
          requestUserLocation();
        }
      })
      .catch(() => {
        // Ignore Permissions API errors on unsupported browsers
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleOutside(e: globalThis.MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLink = (route: RoutePath) => {
    setAboutOpen(false);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isAboutActive = currentRoute.startsWith('/sobre');
  const locale = HEADER_LOCALE_MAP[lang] ?? 'pt-BR';
  const geoCopy = GEO_COPY[lang] ?? GEO_COPY.pt;

  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(now);

  const aboutSubItems: Array<[RoutePath, string, typeof UserCheck]> = [
    ['/sobre/quem-sou', t.nav.aboutStory, UserCheck],
    ['/sobre/experiencia', t.nav.aboutTeam, Award],
    ['/sobre/locais', t.nav.aboutLocations, MapPin],
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#081520]/95 backdrop-blur-md border-b border-[#087E8B]/15 dark:border-[#14B8A6]/15">
      {/* Top Info Strip: Date, Live Time & Geolocation */}
      <div className="bg-[#EBF7F9] dark:bg-[#061826] border-b border-[#087E8B]/15 dark:border-[#14B8A6]/15">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-medium text-[#0B3954] dark:text-[#9FD8DF]">
          <div className="flex items-center gap-3 sm:gap-4 tabular-nums">
            <span className="inline-flex items-center gap-1.5 capitalize">
              <CalendarDays
                className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#14B8A6] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{formattedDate}</span>
            </span>
            <span className="text-[#087E8B]/30 dark:text-[#14B8A6]/30" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#14B8A6] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{formattedTime}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {geoStatus === 'ready' && geoCoords ? (
              <div className="inline-flex items-center gap-1.5">
                <LocateFixed
                  className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#14B8A6] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {formatGeoCoords(geoCoords.lat, geoCoords.lng)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setGeoCoords(null);
                    setGeoStatus('idle');
                  }}
                  title={geoCopy.clearTitle}
                  aria-label={geoCopy.clearTitle}
                  className="ml-0.5 p-0.5 rounded hover:bg-[#087E8B]/15 text-[#087E8B] dark:text-[#14B8A6] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={requestUserLocation}
                disabled={geoStatus === 'loading'}
                title={geoCopy.detectCta}
                className="inline-flex items-center gap-1.5 hover:text-[#087E8B] dark:hover:text-white transition-colors cursor-pointer disabled:opacity-70"
              >
                <MapPin
                  className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#14B8A6] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  {geoStatus === 'loading'
                    ? geoCopy.detecting
                    : geoStatus === 'denied'
                      ? geoCopy.denied
                      : geoCopy.defaultPlace}
                </span>
                <span className="hidden sm:inline text-[10px] font-semibold text-[#087E8B] dark:text-[#14B8A6] underline underline-offset-2 ml-1">
                  {geoCopy.detectCta}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          aria-label="Dr. José Roberto Maranhas — Voltar para o início"
          title="Voltar para o início"
          className="inline-flex items-center py-1 shrink-0 transition-opacity hover:opacity-85"
        >
          <BrandLogo className="h-9 sm:h-10" />
        </a>

        {/* Zone 2: Expanding Turquoise Icon MenuBar */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-1.5 bg-[#F2FAFB] dark:bg-[#0B1E2D] p-1.5 rounded-2xl border border-[#087E8B]/20 dark:border-[#14B8A6]/25 shadow-sm transition-all duration-300"
        >
          <MenuIconButton
            icon={<Home className="w-[18px] h-[18px]" strokeWidth={1.65} aria-hidden="true" />}
            label={t.nav.home}
            active={currentRoute === '/'}
            onClick={() => handleLink('/')}
          />

          <div
            className="w-px h-6 bg-[#087E8B]/20 dark:bg-[#14B8A6]/25 mx-1 shrink-0"
            aria-hidden="true"
          />

          {/* Cascading dropdown menu for SOBRE pages */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <MenuIconButton
              icon={
                <UserRound
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
              }
              label={t.nav.about}
              active={isAboutActive}
              expandedForce={aboutOpen}
              ariaExpanded={aboutOpen}
              ariaHasPopup="menu"
              trailing={
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    aboutOpen ? 'rotate-180' : ''
                  }`}
                />
              }
              onClick={() => setAboutOpen((v) => !v)}
            />

            {aboutOpen && (
              <div role="menu" className="absolute left-0 top-full pt-2.5 w-64 z-50">
                <div className="bg-white dark:bg-[#0B1E2D] border border-[#087E8B]/20 dark:border-[#14B8A6]/25 rounded-2xl shadow-xl p-1.5 space-y-1">
                  {aboutSubItems.map(([path, label, SubIcon]) => (
                    <a
                      key={path}
                      href={path}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(path);
                      }}
                      className={`flex items-center gap-2.5 w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                        currentRoute === path
                          ? 'bg-[#087E8B] text-white font-semibold shadow-sm'
                          : 'text-[#0B3954] dark:text-[#CBD9E4] hover:bg-[#E6F6F8] dark:hover:bg-[#087E8B]/25 hover:text-[#087E8B] dark:hover:text-white'
                      }`}
                    >
                      <SubIcon
                        className={`w-4 h-4 shrink-0 ${
                          currentRoute === path
                            ? 'text-white'
                            : 'text-[#087E8B] dark:text-[#14B8A6]'
                        }`}
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <MenuIconButton
            icon={
              <Stethoscope
                className="w-[18px] h-[18px]"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            }
            label={t.nav.services}
            active={currentRoute === '/servicos'}
            onClick={() => handleLink('/servicos')}
          />

          <MenuIconButton
            icon={
              <MessageSquareQuote
                className="w-[18px] h-[18px]"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            }
            label={t.nav.testimonials}
            active={currentRoute === '/depoimentos'}
            onClick={() => handleLink('/depoimentos')}
          />

          <MenuIconButton
            icon={<Phone className="w-[18px] h-[18px]" strokeWidth={1.65} aria-hidden="true" />}
            label={t.nav.contact}
            active={currentRoute === '/contato'}
            onClick={() => handleLink('/contato')}
          />
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/agendamento"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/agendamento');
            }}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 shadow-sm ${
              currentRoute === '/agendamento'
                ? 'bg-[#06636E] text-white ring-2 ring-[#14B8A6]/40'
                : 'bg-[#087E8B] hover:bg-[#06636E] text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{t.nav.bookCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#087E8B]/20 dark:border-[#14B8A6]/25 bg-[#F2FAFB] dark:bg-[#0B1E2D] text-[#087E8B] dark:text-[#9FD8DF] hover:bg-[#E6F6F8] dark:hover:bg-[#087E8B]/25 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F2FAFB] dark:bg-[#0B1E2D] border-t border-[#087E8B]/15 dark:border-[#14B8A6]/20 px-4 py-4 space-y-2 shadow-lg">
          <button
            type="button"
            onClick={() => handleLink('/')}
            className={`w-full flex items-center gap-2.5 text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              currentRoute === '/'
                ? 'bg-[#087E8B] text-white'
                : 'bg-white dark:bg-[#081520] text-[#0B3954] dark:text-[#CBD9E4] border border-[#087E8B]/15 dark:border-transparent'
            }`}
          >
            <Home
              className={`w-4 h-4 shrink-0 ${
                currentRoute === '/' ? 'text-white' : 'text-[#087E8B] dark:text-[#14B8A6]'
              }`}
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <span>{t.nav.home}</span>
          </button>

          <div className="rounded-xl bg-white dark:bg-[#081520] border border-[#087E8B]/15 dark:border-transparent overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAboutOpen((v) => !v)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                isAboutActive
                  ? 'bg-[#087E8B] text-white'
                  : 'text-[#0B3954] dark:text-[#CBD9E4]'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <UserRound
                  className={`w-4 h-4 shrink-0 ${
                    isAboutActive ? 'text-white' : 'text-[#087E8B] dark:text-[#14B8A6]'
                  }`}
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span>{t.nav.about}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileAboutOpen && (
              <div className="p-2 space-y-1 bg-[#F2FAFB]/60 dark:bg-[#0B1E2D]/60">
                {aboutSubItems.map(([path, label, SubIcon]) => (
                  <button
                    key={path}
                    type="button"
                    onClick={() => handleLink(path)}
                    className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      currentRoute === path
                        ? 'bg-[#087E8B] text-white font-semibold'
                        : 'text-[#0B3954] dark:text-[#CBD9E4] hover:bg-[#E6F6F8] dark:hover:bg-[#087E8B]/25'
                    }`}
                  >
                    <SubIcon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        currentRoute === path ? 'text-white' : 'text-[#087E8B] dark:text-[#14B8A6]'
                      }`}
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLink('/servicos')}
            className={`w-full flex items-center gap-2.5 text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              currentRoute === '/servicos'
                ? 'bg-[#087E8B] text-white'
                : 'bg-white dark:bg-[#081520] text-[#0B3954] dark:text-[#CBD9E4] border border-[#087E8B]/15 dark:border-transparent'
            }`}
          >
            <Stethoscope
              className={`w-4 h-4 shrink-0 ${
                currentRoute === '/servicos' ? 'text-white' : 'text-[#087E8B] dark:text-[#14B8A6]'
              }`}
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <span>{t.nav.services}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLink('/depoimentos')}
            className={`w-full flex items-center gap-2.5 text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              currentRoute === '/depoimentos'
                ? 'bg-[#087E8B] text-white'
                : 'bg-white dark:bg-[#081520] text-[#0B3954] dark:text-[#CBD9E4] border border-[#087E8B]/15 dark:border-transparent'
            }`}
          >
            <MessageSquareQuote
              className={`w-4 h-4 shrink-0 ${
                currentRoute === '/depoimentos'
                  ? 'text-white'
                  : 'text-[#087E8B] dark:text-[#14B8A6]'
              }`}
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <span>{t.nav.testimonials}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLink('/contato')}
            className={`w-full flex items-center gap-2.5 text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              currentRoute === '/contato'
                ? 'bg-[#087E8B] text-white'
                : 'bg-white dark:bg-[#081520] text-[#0B3954] dark:text-[#CBD9E4] border border-[#087E8B]/15 dark:border-transparent'
            }`}
          >
            <Phone
              className={`w-4 h-4 shrink-0 ${
                currentRoute === '/contato' ? 'text-white' : 'text-[#087E8B] dark:text-[#14B8A6]'
              }`}
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <span>{t.nav.contact}</span>
          </button>

          <div className="pt-3 border-t border-[#087E8B]/15 dark:border-[#14B8A6]/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {(['pt', 'en', 'es', 'fr'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-label={code.toUpperCase()}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    lang === code
                      ? 'border-[#087E8B] bg-[#087E8B]/15 dark:bg-[#14B8A6]/20'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <FlagIcon lang={code} className="w-6 h-4" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleLink('/agendamento')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{t.nav.bookCta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
