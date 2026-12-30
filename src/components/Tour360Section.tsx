import { Video, ExternalLink } from 'lucide-react';
import type { Translations } from '../lib/i18n';
import { CMRB_SITE_URL } from '../lib/schedule';

const TOUR_VIDEO_EMBED_URL =
  'https://player.cloudinary.com/embed/?cloud_name=rzeemx3b&public_id=WhatsApp_Video_2026-12-28_at_18.21.51';

const ENVIRONMENT_KEYS: Array<'reception' | 'office' | 'assessment' | 'spine'> = [
  'reception',
  'office',
  'assessment',
  'spine',
];

export function Tour360Section({ t }: { t: Translations }) {
  return (
    <section
      id="tour-360"
      className="py-20 md:py-24 bg-white dark:bg-[#0B1E2D] text-[#1F2937] dark:text-white border-y border-[#0B3954]/8 dark:border-white/10 scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A] mb-3">
              <Video className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{t.tour.kicker}</span>
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B3954] dark:text-white leading-tight text-balance">
              {t.tour.title}
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#1F2937]/75 dark:text-[#BFD7EA] leading-relaxed">
              {t.tour.subtitle}
            </p>
          </div>
          <a
            href={CMRB_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:text-[#0B3954] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {t.tour.externalPhotos}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Clinic Tour Video Player */}
        <div
          role="region"
          aria-label={t.tour.title}
          className="relative w-full h-[420px] sm:h-[520px] md:h-[580px] rounded-2xl overflow-hidden border border-[#0B3954]/12 dark:border-white/15 bg-[#061826] shadow-sm"
        >
          <iframe
            src={TOUR_VIDEO_EMBED_URL}
            title={t.tour.title}
            className="w-full h-full border-0 block"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>

        {/* Clinic Environment Highlights */}
        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          {ENVIRONMENT_KEYS.map((key, idx) => {
            const station = t.tour.stations[key];
            return (
              <div
                key={key}
                className="text-left px-4 py-3.5 rounded-xl border bg-[#F4F9FC] dark:bg-white/5 border-[#0B3954]/10 dark:border-white/10 text-[#0B3954] dark:text-white"
              >
                <span className="block text-[11px] font-semibold tracking-wider text-[#B89242] dark:text-[#D4B46A] tabular-nums mb-0.5">
                  0{idx + 1}
                </span>
                <span className="block text-sm font-semibold mb-1">
                  {station.label}
                </span>
                <span className="block text-xs text-[#1F2937]/70 dark:text-[#BFD7EA] leading-relaxed">
                  {station.desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
