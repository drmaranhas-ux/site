import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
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
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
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

  const navItemClass = (active: boolean) =>
    `transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'border-[#087E8B] text-[#087E8B] dark:text-[#BFD7EA] dark:border-[#D4B46A]'
        : 'border-transparent hover:text-[#087E8B] dark:hover:text-[#BFD7EA]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#081520]/95 backdrop-blur-md border-b border-[#0B3954]/10 dark:border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official theme-aware brand logo linking back to Home */}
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

        {/* Zone 2: Clean single-line multi-page cascading navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-[0.06em] text-[#1F2937]/80 dark:text-[#CBD9E4]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/');
            }}
            className={navItemClass(currentRoute === '/')}
          >
            {t.nav.home}
          </a>

          {/* Cascading dropdown menu for SOBRE pages */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAboutOpen((v) => !v)}
              aria-expanded={aboutOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 cursor-pointer ${navItemClass(isAboutActive)}`}
            >
              {t.nav.about}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${aboutOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {aboutOpen && (
              <div role="menu" className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl shadow-lg py-2">
                  {(
                    [
                      ['/sobre/quem-sou', t.nav.aboutStory],
                      ['/sobre/experiencia', t.nav.aboutTeam],
                      ['/sobre/locais', t.nav.aboutLocations],
                    ] as [RoutePath, string][]
                  ).map(([path, label]) => (
                    <a
                      key={path}
                      href={path}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(path);
                      }}
                      className={`block w-full text-left px-4 py-2.5 text-sm font-medium tracking-normal transition-colors ${
                        currentRoute === path
                          ? 'bg-[#E8F2F8] dark:bg-white/10 text-[#087E8B] dark:text-[#D4B46A]'
                          : 'text-[#1F2937] dark:text-[#E5EDF2] hover:bg-[#F4F9FC] dark:hover:bg-white/5 hover:text-[#087E8B]'
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/servicos"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/servicos');
            }}
            className={navItemClass(currentRoute === '/servicos')}
          >
            {t.nav.services}
          </a>

          <a
            href="/depoimentos"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/depoimentos');
            }}
            className={navItemClass(currentRoute === '/depoimentos')}
          >
            {t.nav.testimonials}
          </a>

          <a
            href="/contato"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/contato');
            }}
            className={navItemClass(currentRoute === '/contato')}
          >
            {t.nav.contact}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/agendamento"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/agendamento');
            }}
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B3954] dark:text-white hover:bg-[#0B3954]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-[#0B1E2D] border-t border-[#0B3954]/10 dark:border-white/10 px-5 py-4 space-y-2 shadow-lg">
          <button
            type="button"
            onClick={() => handleLink('/')}
            className={`w-full text-left py-2.5 text-sm font-semibold ${
              currentRoute === '/' ? 'text-[#087E8B]' : 'text-[#0B3954] dark:text-white'
            }`}
          >
            {t.nav.home}
          </button>

          <div>
            <button
              type="button"
              onClick={() => setMobileAboutOpen((v) => !v)}
              className={`w-full flex items-center justify-between py-2.5 text-sm font-semibold ${
                isAboutActive ? 'text-[#087E8B]' : 'text-[#0B3954] dark:text-white'
              }`}
            >
              <span>{t.nav.about}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 pb-2 space-y-1">
                {(
                  [
                    ['/sobre/quem-sou', t.nav.aboutStory],
                    ['/sobre/experiencia', t.nav.aboutTeam],
                    ['/sobre/locais', t.nav.aboutLocations],
                  ] as [RoutePath, string][]
                ).map(([path, label]) => (
                  <button
                    key={path}
                    type="button"
                    onClick={() => handleLink(path)}
                    className={`block w-full text-left py-2 text-sm ${
                      currentRoute === path
                        ? 'font-semibold text-[#087E8B]'
                        : 'text-[#1F2937]/80 dark:text-[#CBD9E4]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLink('/servicos')}
            className={`w-full text-left py-2.5 text-sm font-semibold ${
              currentRoute === '/servicos' ? 'text-[#087E8B]' : 'text-[#0B3954] dark:text-white'
            }`}
          >
            {t.nav.services}
          </button>
          <button
            type="button"
            onClick={() => handleLink('/depoimentos')}
            className={`w-full text-left py-2.5 text-sm font-semibold ${
              currentRoute === '/depoimentos' ? 'text-[#087E8B]' : 'text-[#0B3954] dark:text-white'
            }`}
          >
            {t.nav.testimonials}
          </button>
          <button
            type="button"
            onClick={() => handleLink('/contato')}
            className={`w-full text-left py-2.5 text-sm font-semibold ${
              currentRoute === '/contato' ? 'text-[#087E8B]' : 'text-[#0B3954] dark:text-white'
            }`}
          >
            {t.nav.contact}
          </button>

          <div className="pt-3 border-t border-[#0B3954]/10 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {(['pt', 'en', 'es', 'fr'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-label={code.toUpperCase()}
                  className={`p-1.5 rounded-md border transition-colors ${
                    lang === code
                      ? 'border-[#087E8B] bg-[#E8F2F8] dark:bg-white/10'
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
              className="px-4 py-2.5 rounded-lg bg-[#087E8B] text-white text-xs font-semibold whitespace-nowrap"
            >
              {t.nav.bookCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
