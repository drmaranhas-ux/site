import { useState, useRef, useEffect } from 'react';
import {
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Pause,
  Play,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Translations } from '../lib/i18n';
import { CMRB_SITE_URL } from '../lib/schedule';

interface TourStation {
  id: 'reception' | 'office' | 'assessment' | 'spine';
  image: string;
  hotspots: { x: number; y: number; text: string }[];
}

const STATIONS: TourStation[] = [
  {
    id: 'reception',
    image: '/src/assets/images/clinic_tour_reception_1798638607268.jpg',
    hotspots: [
      { x: 30, y: 58, text: 'Sala de espera acolhedora e climatizada' },
      { x: 74, y: 54, text: 'Recepção principal do CMRB' },
    ],
  },
  {
    id: 'office',
    image: '/src/assets/images/service_consultation_1798638605577.jpg',
    hotspots: [
      { x: 52, y: 50, text: 'Análise digital de exames durante a consulta' },
    ],
  },
  {
    id: 'assessment',
    image: '/src/assets/images/service_knee_joint_1798638605497.jpg',
    hotspots: [
      { x: 48, y: 48, text: 'Avaliação clínica articular individualizada' },
    ],
  },
  {
    id: 'spine',
    image: '/src/assets/images/service_spine_posture_1798638608497.jpg',
    hotspots: [
      { x: 66, y: 44, text: 'Visualização radiográfica em alta definição' },
    ],
  },
];

export function Tour360Section({ t }: { t: Translations }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [panX, setPanX] = useState(50);
  const [zoom, setZoom] = useState(1.12);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const dragStartRef = useRef<{ x: number; pan: number } | null>(null);

  const station = STATIONS[activeIdx];
  const stationMeta = t.tour.stations[station.id];

  useEffect(() => {
    if (!autoRotate || isDragging) return;
    let dir = 1;
    const timer = window.setInterval(() => {
      setPanX((prev) => {
        const next = prev + dir * 0.14;
        if (next >= 92) dir = -1;
        if (next <= 8) dir = 1;
        return Math.max(8, Math.min(92, next));
      });
    }, 30);
    return () => window.clearInterval(timer);
  }, [autoRotate, isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setAutoRotate(false);
    dragStartRef.current = { x: e.clientX, pan: panX };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const nextPan = dragStartRef.current.pan - dx * 0.16;
    setPanX(Math.max(0, Math.min(100, nextPan)));
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      setAutoRotate(false);
      setPanX((p) => Math.max(0, p - 6));
    } else if (e.key === 'ArrowRight') {
      setAutoRotate(false);
      setPanX((p) => Math.min(100, p + 6));
    }
  };

  const changeStation = (idx: number) => {
    setActiveIdx(idx);
    setPanX(50);
    setZoom(1.12);
    setActiveHotspot(null);
  };

  return (
    <section
      id="tour-360"
      className="py-20 md:py-24 bg-white dark:bg-[#0B1E2D] text-[#1F2937] dark:text-white border-y border-[#0B3954]/8 dark:border-white/10 scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A] mb-3">
              {t.tour.kicker}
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

        {/* Panoramic Interactive Viewport */}
        <div
          tabIndex={0}
          role="region"
          aria-label={t.tour.title}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full h-[360px] sm:h-[440px] md:h-[500px] rounded-2xl overflow-hidden border border-[#0B3954]/12 dark:border-white/15 bg-white dark:bg-[#072638] shadow-sm select-none touch-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <img
            src={station.image}
            alt={stationMeta.label}
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover transition-transform duration-150 ease-out"
            style={{
              objectPosition: `${panX}% 50%`,
              transform: `scale(${zoom})`,
            }}
          />

          {/* Gentle scrim overlay only near bottom for clean legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B3954]/65 via-[#0B3954]/20 to-transparent" />

          {/* Top Bar Inside Viewer */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-[#072638]/80 backdrop-blur-sm border border-[#0B3954]/10 dark:border-white/15 text-xs font-medium text-[#0B3954] dark:text-white shadow-sm">
              <Compass className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A]" />
              <span>{t.tour.dragHint}</span>
              <span className="text-[#1F2937]/60 dark:text-[#BFD7EA] tabular-nums">
                · {Math.round(panX * 3.6)}°
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-1 bg-white/90 dark:bg-[#072638]/80 backdrop-blur-sm border border-[#0B3954]/10 dark:border-white/15 rounded-lg p-1 text-[#0B3954] dark:text-white shadow-sm">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setAutoRotate((v) => !v);
                }}
                aria-label={autoRotate ? t.tour.autoRotateOn : t.tour.autoRotateOff}
                className="p-2 rounded-md hover:bg-[#E8F2F8] dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))));
                }}
                aria-label="Zoom in"
                className="p-2 rounded-md hover:bg-[#E8F2F8] dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))));
                }}
                aria-label="Zoom out"
                className="p-2 rounded-md hover:bg-[#E8F2F8] dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPanX(50);
                  setZoom(1.12);
                }}
                aria-label={t.tour.resetView}
                className="p-2 rounded-md hover:bg-[#E8F2F8] dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Info Hotspots */}
          {station.hotspots.map((hs, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveHotspot((prev) => (prev === hs.text ? null : hs.text));
              }}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border-2 border-[#087E8B] text-[#0B3954] text-xs font-bold flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
              aria-label={hs.text}
            >
              {idx + 1}
            </button>
          ))}

          {activeHotspot && (
            <div className="absolute top-16 left-4 max-w-xs bg-white/95 dark:bg-[#072638]/92 backdrop-blur-sm border border-[#087E8B]/40 rounded-xl px-4 py-2.5 text-xs font-medium text-[#0B3954] dark:text-white shadow-lg">
              {activeHotspot}
            </div>
          )}

          {/* Previous / Next station arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              changeStation((activeIdx - 1 + STATIONS.length) % STATIONS.length);
            }}
            aria-label="Ambiente anterior"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-[#072638]/75 hover:bg-[#087E8B] text-[#0B3954] dark:text-white hover:text-white border border-[#0B3954]/10 dark:border-white/15 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              changeStation((activeIdx + 1) % STATIONS.length);
            }}
            aria-label="Próximo ambiente"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-[#072638]/75 hover:bg-[#087E8B] text-[#0B3954] dark:text-white hover:text-white border border-[#0B3954]/10 dark:border-white/15 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Active Station Description */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-none">
            <div>
              <h3 className="text-lg font-semibold text-white">{stationMeta.label}</h3>
              <p className="text-xs sm:text-sm text-white/90">{stationMeta.desc}</p>
            </div>
          </div>
        </div>

        {/* Station Selector Tabs */}
        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          {STATIONS.map((st, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => changeStation(idx)}
                className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-white/15 border-[#087E8B] dark:border-[#D4B46A] text-[#0B3954] dark:text-white shadow-sm'
                    : 'bg-white/60 dark:bg-white/5 border-[#0B3954]/10 dark:border-white/10 text-[#1F2937]/75 dark:text-[#BFD7EA] hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <span className="block text-[11px] font-semibold tracking-wider text-[#B89242] dark:text-[#D4B46A] tabular-nums mb-0.5">
                  0{idx + 1}
                </span>
                <span className="block text-sm font-medium truncate">
                  {t.tour.stations[st.id].label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
