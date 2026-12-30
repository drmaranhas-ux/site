import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { Language } from '../lib/i18n';

export const INSTAGRAM_URL = 'https://www.instagram.com/maranhasjr/';

const INSTAGRAM_COPY: Record<
  Language,
  { kicker: string; title: string; cta: string; fallback: string }
> = {
  pt: {
    kicker: 'Acompanhe no Instagram',
    title: 'Conteúdos de ortopedia e novidades do consultório',
    cta: 'Seguir @maranhasjr',
    fallback: 'Ver perfil @maranhasjr no Instagram',
  },
  en: {
    kicker: 'Follow on Instagram',
    title: 'Orthopedic insights and clinic updates',
    cta: 'Follow @maranhasjr',
    fallback: 'View @maranhasjr on Instagram',
  },
  es: {
    kicker: 'Síganos en Instagram',
    title: 'Contenidos de ortopedia y novedades del consultorio',
    cta: 'Seguir a @maranhasjr',
    fallback: 'Ver @maranhasjr en Instagram',
  },
  fr: {
    kicker: 'Suivre sur Instagram',
    title: 'Conseils d’orthopédie et actualités du cabinet',
    cta: 'Suivre @maranhasjr',
    fallback: 'Voir @maranhasjr sur Instagram',
  },
};

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

interface InstagramWidgetProps {
  lang?: Language;
  routeKey?: string;
}

export function InstagramWidget({ lang = 'pt', routeKey = '/' }: InstagramWidgetProps) {
  const [maxHeight, setMaxHeight] = useState<string>('1100px');
  const embedHostRef = useRef<HTMLDivElement>(null);
  const copy = INSTAGRAM_COPY[lang] ?? INSTAGRAM_COPY.pt;

  useEffect(() => {
    const updateMaxHeight = () => {
      if (window.innerWidth < 768) {
        setMaxHeight('600px');
      } else if (window.innerWidth < 1024) {
        setMaxHeight('900px');
      } else {
        setMaxHeight('1100px');
      }
    };

    updateMaxHeight();
    window.addEventListener('resize', updateMaxHeight, { passive: true });
    return () => window.removeEventListener('resize', updateMaxHeight);
  }, []);

  // Isolate Instagram's DOM-mutating embed.js inside an unmanaged host node
  // so React never throws NotFoundError (removeChild) during route transitions.
  useEffect(() => {
    const host = embedHostRef.current;
    if (!host) return;

    const blockquote = document.createElement('blockquote');
    blockquote.className = 'instagram-media';
    blockquote.setAttribute('data-instgrm-permalink', INSTAGRAM_URL);
    blockquote.setAttribute('data-instgrm-version', '14');
    Object.assign(blockquote.style, {
      background: '#FFF',
      border: '0',
      borderRadius: '12px',
      boxShadow:
        '0 0 1px 0 rgba(11,57,84,0.18), 0 8px 28px 0 rgba(11,57,84,0.08)',
      margin: '1px',
      maxWidth: '100%',
      minWidth: '280px',
      padding: '0',
      width: 'calc(100% - 2px)',
      maxHeight,
    });

    const link = document.createElement('a');
    link.href = INSTAGRAM_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className =
      'flex flex-col items-center justify-center gap-3 p-8 text-center text-[#0B3954] hover:text-[#087E8B] transition-colors';

    const iconWrap = document.createElement('span');
    iconWrap.className =
      'w-12 h-12 rounded-2xl bg-[#F4F9FC] border border-[#0B3954]/10 flex items-center justify-center text-[#087E8B]';

    const icon = document.createElement('i');
    icon.className = 'bi bi-instagram text-2xl leading-none';
    icon.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(icon);

    const label = document.createElement('span');
    label.className = 'text-sm font-semibold';
    label.textContent = copy.fallback;

    const handle = document.createElement('span');
    handle.className = 'text-xs text-[#1F2937]/65';
    handle.textContent = 'instagram.com/maranhasjr';

    link.append(iconWrap, label, handle);
    blockquote.appendChild(link);
    host.replaceChildren(blockquote);

    const processEmbeds = () => {
      try {
        window.instgrm?.Embeds?.process();
      } catch {
        // Keep safe fallback card visible if embed script fails
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-instagram-embed="true"]'
    );

    if (existing) {
      if (window.instgrm?.Embeds) {
        processEmbeds();
      } else {
        existing.addEventListener('load', processEmbeds, { once: true });
      }
    } else {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      script.dataset.instagramEmbed = 'true';
      script.addEventListener('load', processEmbeds, { once: true });
      document.body.appendChild(script);
    }

    return () => {
      host.replaceChildren();
    };
  }, [routeKey, maxHeight, copy.fallback]);

  return (
    <section
      aria-label="Instagram @maranhasjr"
      className="py-10 md:py-14 lg:py-16 bg-white dark:bg-[#081520] border-t border-[#0B3954]/10 dark:border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A]">
              <i className="bi bi-instagram text-sm leading-none" aria-hidden="true" />
              {copy.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B3954] dark:text-white leading-tight">
              {copy.title}
            </h2>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <i className="bi bi-instagram text-sm leading-none" aria-hidden="true" />
            {copy.cta}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex justify-center items-center overflow-x-auto md:overflow-visible">
          <div
            ref={embedHostRef}
            className="w-full md:w-[85%] lg:w-[90%] flex justify-center"
          />
        </div>
      </div>
    </section>
  );
}

export default InstagramWidget;
