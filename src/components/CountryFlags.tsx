import type { Language } from '../lib/i18n';

export function FlagIcon({ lang, className = 'w-5 h-3.5' }: { lang: Language; className?: string }) {
  if (lang === 'pt') {
    return (
      <svg
        viewBox="0 0 28 20"
        className={`${className} rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`}
        aria-hidden="true"
      >
        <rect width="28" height="20" fill="#009B3A" />
        <polygon points="14,2.5 25,10 14,17.5 3,10" fill="#FFDF00" />
        <circle cx="14" cy="10" r="4.2" fill="#002776" />
        <path
          d="M10.2,9.2 Q14,8.1 17.8,10.6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (lang === 'en') {
    return (
      <svg
        viewBox="0 0 28 20"
        className={`${className} rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`}
        aria-hidden="true"
      >
        <rect width="28" height="20" fill="#B22234" />
        <rect y="2" width="28" height="2" fill="#FFFFFF" />
        <rect y="6" width="28" height="2" fill="#FFFFFF" />
        <rect y="10" width="28" height="2" fill="#FFFFFF" />
        <rect y="14" width="28" height="2" fill="#FFFFFF" />
        <rect y="18" width="28" height="2" fill="#FFFFFF" />
        <rect width="12" height="10" fill="#3C3B6E" />
        <circle cx="3" cy="2.6" r="0.7" fill="#FFFFFF" />
        <circle cx="6" cy="2.6" r="0.7" fill="#FFFFFF" />
        <circle cx="9" cy="2.6" r="0.7" fill="#FFFFFF" />
        <circle cx="4.5" cy="5" r="0.7" fill="#FFFFFF" />
        <circle cx="7.5" cy="5" r="0.7" fill="#FFFFFF" />
        <circle cx="3" cy="7.4" r="0.7" fill="#FFFFFF" />
        <circle cx="6" cy="7.4" r="0.7" fill="#FFFFFF" />
        <circle cx="9" cy="7.4" r="0.7" fill="#FFFFFF" />
      </svg>
    );
  }
  if (lang === 'es') {
    return (
      <svg
        viewBox="0 0 28 20"
        className={`${className} rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`}
        aria-hidden="true"
      >
        <rect width="28" height="20" fill="#AA151B" />
        <rect y="5" width="28" height="10" fill="#F1BF00" />
        <rect x="6" y="7.5" width="3" height="5" rx="0.8" fill="#AA151B" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 28 20"
      className={`${className} rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`}
      aria-hidden="true"
    >
      <rect width="9.33" height="20" fill="#002395" />
      <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
      <rect x="18.67" width="9.33" height="20" fill="#ED2939" />
    </svg>
  );
}
