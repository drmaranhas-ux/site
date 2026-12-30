import { useEffect, useState } from 'react';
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

  useEffect(() => {
    const processEmbeds = () => {
      window.instgrm?.Embeds?.process();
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
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.dataset.instagramEmbed = 'true';
    script.addEventListener('load', processEmbeds, { once: true });
    document.body.appendChild(script);
  }, [routeKey]);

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
          <div className="w-full md:w-[85%] lg:w-[90%] flex justify-center">
            <blockquote
              key={routeKey}
              className="instagram-media"
              data-instgrm-permalink={INSTAGRAM_URL}
              data-instgrm-version="14"
              style={{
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
              }}
            >
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 p-8 text-center text-[#0B3954] hover:text-[#087E8B] transition-colors"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#F4F9FC] border border-[#0B3954]/10 flex items-center justify-center text-[#087E8B]">
                  <i className="bi bi-instagram text-2xl leading-none" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">{copy.fallback}</span>
                <span className="text-xs text-[#1F2937]/65">instagram.com/maranhasjr</span>
              </a>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InstagramWidget;
