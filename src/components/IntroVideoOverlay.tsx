import { useEffect, useRef, useState } from 'react';
import { ArrowRight, SkipForward } from 'lucide-react';
import type { Language } from '../lib/i18n';

const INTRO_VIDEO_URL =
  'https://res.cloudinary.com/rzeemx3b/video/upload/q_auto,f_auto/WhatsApp_Video_2026-12-30_at_17.47.10_1.mp4';
const INTRO_VIDEO_POSTER =
  'https://res.cloudinary.com/rzeemx3b/video/upload/so_0,q_auto,f_jpg/WhatsApp_Video_2026-12-30_at_17.47.10_1.jpg';

const INTRO_COPY: Record<
  Language,
  {
    dialogLabel: string;
    skipIntro: string;
    enterSite: string;
    videoFallbackAlt: string;
  }
> = {
  pt: {
    dialogLabel: 'Vídeo de apresentação — Dr. José Roberto Maranhas Júnior',
    skipIntro: 'Pular intro',
    enterSite: 'Acessar Site',
    videoFallbackAlt: 'Apresentação do consultório Dr. José Roberto Maranhas Júnior',
  },
  en: {
    dialogLabel: 'Introduction video — Dr. José Roberto Maranhas Júnior',
    skipIntro: 'Skip intro',
    enterSite: 'Enter Site',
    videoFallbackAlt: 'Dr. José Roberto Maranhas Júnior clinic introduction',
  },
  es: {
    dialogLabel: 'Video de presentación — Dr. José Roberto Maranhas Júnior',
    skipIntro: 'Saltar intro',
    enterSite: 'Acceder al Sitio',
    videoFallbackAlt: 'Presentación de la clínica del Dr. José Roberto Maranhas Júnior',
  },
  fr: {
    dialogLabel: 'Vidéo d’introduction — Dr José Roberto Maranhas Júnior',
    skipIntro: 'Passer l’intro',
    enterSite: 'Accéder au Site',
    videoFallbackAlt: 'Présentation du cabinet du Dr José Roberto Maranhas Júnior',
  },
};

interface IntroVideoOverlayProps {
  lang: Language;
  onDismiss: () => void;
}

export function IntroVideoOverlay({ lang, onDismiss }: IntroVideoOverlayProps) {
  const copy = INTRO_COPY[lang] ?? INTRO_COPY.pt;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [closing, setClosing] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleClose = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      onDismiss();
    }, 200);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setReducedMotion(motionQuery.matches);
      const vid = videoRef.current;
      if (!vid) return;
      if (motionQuery.matches) {
        vid.pause();
      } else {
        vid.play().catch(() => {
          // Ignore browser autoplay restrictions
        });
      }
    };

    syncMotion();
    motionQuery.addEventListener?.('change', syncMotion);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      motionQuery.removeEventListener?.('change', syncMotion);
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogLabel}
      className={`fixed inset-0 z-[70] bg-[#061826] transition-opacity duration-200 ${
        closing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-bleed video without Cloudinary player chrome */}
      {!videoFailed && !reducedMotion ? (
        <video
          ref={videoRef}
          src={INTRO_VIDEO_URL}
          poster={INTRO_VIDEO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover object-center select-none pointer-events-none"
        />
      ) : (
        <img
          src={INTRO_VIDEO_POSTER}
          alt={copy.videoFallbackAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center select-none"
        />
      )}

      {/* Measured contrast scrims at top and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#061826]/70 via-[#061826]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#061826]/85 via-[#061826]/35 to-transparent"
      />

      {/* Top-right: Pular intro */}
      <div className="absolute top-5 right-5 sm:top-7 sm:right-8 z-10">
        <button
          type="button"
          onClick={handleClose}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#061826]/70 hover:bg-[#061826]/90 text-white border border-white/25 backdrop-blur-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          <span>{copy.skipIntro}</span>
          <SkipForward className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom-center: Acessar Site */}
      <div className="absolute inset-x-0 bottom-8 sm:bottom-12 z-10 flex justify-center px-5">
        <button
          type="button"
          onClick={handleClose}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white border border-white/20 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 shadow-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          <span>{copy.enterSite}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
