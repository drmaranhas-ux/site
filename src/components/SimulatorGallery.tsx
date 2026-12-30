import { useMemo, useRef, useState } from 'react';
import {
  Activity,
  Bone,
  Box,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Globe,
  Layers,
  Maximize2,
  MousePointerClick,
  Rotate3d,
  X,
} from 'lucide-react';
import type { Language } from '../lib/i18n';
import { FlagIcon } from './CountryFlags';

type ModelCategory = 'all' | 'knee' | 'muscles' | 'trauma';

interface SimulatorModel {
  uid: string;
  category: Exclude<ModelCategory, 'all'>;
  thumbnail: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

const SIMULATOR_MODELS: SimulatorModel[] = [
  {
    uid: 'bd50aacad58b488ea80ed973b4874a08',
    category: 'knee',
    thumbnail:
      'https://media.sketchfab.com/models/bd50aacad58b488ea80ed973b4874a08/thumbnails/eba8bd44ba014e7a8579096f28fbda67/117d97d5638e4038ab2322783219db0a.jpeg',
    title: {
      pt: 'Anatomia do Joelho',
      en: 'Knee Anatomy',
      es: 'Anatomía de la Rodilla',
      fr: 'Anatomie du Genou',
    },
    description: {
      pt: 'Visualização tridimensional dos ossos, cartilagens e principais estruturas articulares do joelho.',
      en: '3D visualization of the bones, cartilage, and key joint structures of the knee.',
      es: 'Visualización tridimensional de los huesos, cartílagos y estructuras articulares principales de la rodilla.',
      fr: 'Visualisation 3D des os, cartilages et principales structures articulaires du genou.',
    },
  },
  {
    uid: '65b6b0510aa04de39df4e8034c30b580',
    category: 'trauma',
    thumbnail:
      'https://media.sketchfab.com/models/65b6b0510aa04de39df4e8034c30b580/thumbnails/875c84e2ffd5417aa1ae8179dba0514b/720x405.jpeg',
    title: {
      pt: 'Fratura Acetabular da Pelve',
      en: 'Acetabular Fracture of the Pelvis',
      es: 'Fractura Acetabular de la Pelvis',
      fr: 'Fracture Acétabulaire du Bassin',
    },
    description: {
      pt: 'Modelo anatômico de fratura na região do acetábulo pélvico para compreensão de traços articulares em traumatologia.',
      en: 'Anatomical model of an acetabular pelvic fracture illustrating intra-articular trauma patterns.',
      es: 'Modelo anatómico de fractura en el acetábulo pélvico para comprender los trazos articulares en traumatología.',
      fr: 'Modèle anatomique de fracture du cotyle pelvien illustrant les traits articulaires en traumatologie.',
    },
  },
  {
    uid: 'e28854f7ca6342ba881eeedc9445abe9',
    category: 'knee',
    thumbnail:
      'https://media.sketchfab.com/models/e28854f7ca6342ba881eeedc9445abe9/thumbnails/67ffe837adcf4318b9cd2619825df5e9/5720cff8bdf14f4cab2f8e892ec168f1.jpeg',
    title: {
      pt: 'Joelho — Lesão do LCP (Sinal da Gaveta Posterior)',
      en: 'Knee — PCL Sag Sign',
      es: 'Rodilla — Lesión del LCP (Signo de Cajón Posterior)',
      fr: 'Genou — Lésion du LCP (Signe du Tiroir Postérieur)',
    },
    description: {
      pt: 'Demonstração da instabilidade posterior da tíbia associada à insuficiência do ligamento cruzado posterior.',
      en: 'Anatomical demonstration of posterior tibial sag caused by posterior cruciate ligament (PCL) injury.',
      es: 'Demostración de la inestabilidad posterior de la tibia asociada a lesión del ligamento cruzado posterior.',
      fr: 'Démonstration du recul tibial postérieur lié à une lésion du ligament croisé postérieur.',
    },
  },
  {
    uid: '69c85888d5c54098a00639fe4897af5e',
    category: 'trauma',
    thumbnail:
      'https://media.sketchfab.com/models/69c85888d5c54098a00639fe4897af5e/thumbnails/93e3429c77404d4a882fb53057403719/e52b52f791f943cdada9b029a25e27d7.jpeg',
    title: {
      pt: 'Fratura do Tálus (Tornozelo)',
      en: 'Fracture of the Talus',
      es: 'Fractura del Astrágalo (Tobillo)',
      fr: 'Fracture du Talus (Cheville)',
    },
    description: {
      pt: 'Estudo tridimensional de fratura do tálus, osso essencial para a mobilidade e sustentação do tornozelo.',
      en: '3D study of a talus fracture, a critical bone for ankle mobility and weight transmission.',
      es: 'Estudio 3D de fractura del astrágalo, hueso fundamental en la movilidad y carga del tobillo.',
      fr: 'Étude 3D d’une fracture du talus, os essentiel pour la mobilité et l’appui de la cheville.',
    },
  },
  {
    uid: '8edd3f92c8564db1bc0b935847a06a7e',
    category: 'muscles',
    thumbnail:
      'https://media.sketchfab.com/models/8edd3f92c8564db1bc0b935847a06a7e/thumbnails/bdae93099c2a424a8df8043b295d0f36/6cd97b1085644602a81c44d144cf71b5.jpeg',
    title: {
      pt: 'Músculos Flexores do Joelho',
      en: 'Knee Flexors',
      es: 'Músculos Flexores de la Rodilla',
      fr: 'Muscles Fléchisseurs du Genou',
    },
    description: {
      pt: 'Detalhamento dos grupos musculares posteriores responsáveis pela flexão e estabilidade dinâmica do joelho.',
      en: 'Detailed view of the posterior muscle groups responsible for knee flexion and dynamic stability.',
      es: 'Detalle de los grupos musculares posteriores encargados de la flexión y estabilidad dinámica de la rodilla.',
      fr: 'Détail des groupes musculaires postérieurs assurant la flexion et la stabilité dynamique du genou.',
    },
  },
  {
    uid: '765feaaebb4743dab7eeabb35c89cf10',
    category: 'muscles',
    thumbnail:
      'https://media.sketchfab.com/models/765feaaebb4743dab7eeabb35c89cf10/thumbnails/9243503826ef4794b0760548c672565e/8c0fc33ae0904c92b3fbd5e50836133a.jpeg',
    title: {
      pt: 'Anatomia Muscular do Joelho',
      en: 'Knee Anatomy: Muscles',
      es: 'Anatomía Muscular de la Rodilla',
      fr: 'Anatomie Musculaire du Genou',
    },
    description: {
      pt: 'Visão integrada dos músculos, tendões e inserções que protegem e movimentam a articulação do joelho.',
      en: 'Integrated anatomical view of the muscles, tendons, and insertions supporting knee motion.',
      es: 'Visión integrada de los músculos, tendones e inserciones que protegen y movilizan la rodilla.',
      fr: 'Vue intégrée des muscles, tendons et insertions qui protègent et mobilisent le genou.',
    },
  },
  {
    uid: 'fofl9pAJfKAJMPcdGj01pSZavZH',
    category: 'knee',
    thumbnail:
      'https://media.sketchfab.com/models/fofl9pAJfKAJMPcdGj01pSZavZH/thumbnails/df1d542859d047b2ba9fce6938961cab/4ae2d811d70c4d56974b943daddf6b5e.jpeg',
    title: {
      pt: 'Joelho Humano Completo',
      en: 'Human Knee',
      es: 'Rodilla Humana Completa',
      fr: 'Genou Humain Complet',
    },
    description: {
      pt: 'Modelo estrutural completo do joelho humano para orientação visual e esclarecimento em consulta.',
      en: 'Complete structural model of the human knee for visual guidance and patient education.',
      es: 'Modelo estructural completo de la rodilla humana para orientación visual y educación del paciente.',
      fr: 'Modèle structurel complet du genou humain pour l’orientation visuelle et l’éducation du patient.',
    },
  },
];

interface SimulatorCopy {
  kicker: string;
  title: string;
  subtitle: string;
  translateLabel: string;
  categories: Record<ModelCategory, string>;
  interactiveHint: string;
  galleryHeading: string;
  activeBadge: string;
  viewModelBtn: string;
  prevBtn: string;
  nextBtn: string;
  expandBtn: string;
  closeModal: string;
  bookBtn: string;
  consentTitle: string;
  consentDesc: string;
  consentBtn: string;
}

const SIMULATOR_COPY: Record<Language, SimulatorCopy> = {
  pt: {
    kicker: 'Anatomia & Ortopedia 3D',
    title: 'Simulador',
    subtitle:
      'Explore modelos anatômicos interativos em 3D para compreender melhor lesões, fraturas e estruturas do joelho.',
    translateLabel: 'Traduzir página:',
    categories: {
      all: 'Todas as galerias',
      knee: 'Joelho',
      muscles: 'Musculatura',
      trauma: 'Fraturas e Trauma',
    },
    interactiveHint: 'Arraste para girar em 360° • Role para aproximar',
    galleryHeading: 'Galeria de Modelos Anatômicos',
    activeBadge: 'No simulador',
    viewModelBtn: 'Abrir no simulador',
    prevBtn: 'Modelo anterior',
    nextBtn: 'Próximo modelo',
    expandBtn: 'Ampliar simulador',
    closeModal: 'Fechar visualização ampliada',
    bookBtn: 'Agendar avaliação',
    consentTitle: 'Simulador 3D Interativo',
    consentDesc:
      'A visualização 3D interativa está pausada conforme sua preferência de cookies para mídias externas.',
    consentBtn: 'Ativar simulador 3D',
  },
  en: {
    kicker: '3D Orthopedic Anatomy',
    title: 'Simulator',
    subtitle:
      'Explore interactive 3D anatomical models to better understand knee structures, muscles, and orthopedic fractures.',
    translateLabel: 'Translate page:',
    categories: {
      all: 'All galleries',
      knee: 'Knee',
      muscles: 'Muscles',
      trauma: 'Fractures & Trauma',
    },
    interactiveHint: 'Drag to rotate 360° • Scroll to zoom',
    galleryHeading: 'Anatomical Model Gallery',
    activeBadge: 'Active model',
    viewModelBtn: 'Open in simulator',
    prevBtn: 'Previous model',
    nextBtn: 'Next model',
    expandBtn: 'Expand simulator',
    closeModal: 'Close expanded view',
    bookBtn: 'Book consultation',
    consentTitle: 'Interactive 3D Simulator',
    consentDesc:
      'Interactive 3D rendering is paused according to your external media privacy preferences.',
    consentBtn: 'Load 3D simulator',
  },
  es: {
    kicker: 'Anatomía Ortopédica 3D',
    title: 'Simulador',
    subtitle:
      'Explore modelos anatómicos interactivos en 3D para comprender mejor lesiones, músculos y fracturas ortopédicas.',
    translateLabel: 'Traducir página:',
    categories: {
      all: 'Todas las galerías',
      knee: 'Rodilla',
      muscles: 'Musculatura',
      trauma: 'Fracturas y Trauma',
    },
    interactiveHint: 'Arrastre para girar 360° • Desplace para acercar',
    galleryHeading: 'Galería de Modelos Anatómicos',
    activeBadge: 'En el simulador',
    viewModelBtn: 'Abrir en simulador',
    prevBtn: 'Modelo anterior',
    nextBtn: 'Siguiente modelo',
    expandBtn: 'Ampliar simulador',
    closeModal: 'Cerrar vista ampliada',
    bookBtn: 'Solicitar cita',
    consentTitle: 'Simulador 3D Interactivo',
    consentDesc:
      'La visualización 3D interactiva está pausada según su preferencia de cookies para medios externos.',
    consentBtn: 'Activar simulador 3D',
  },
  fr: {
    kicker: 'Anatomie Orthopédique 3D',
    title: 'Simulateur',
    subtitle:
      'Explorez des modèles anatomiques interactifs en 3D pour mieux comprendre le genou, ses muscles et les fractures.',
    translateLabel: 'Traduire la page :',
    categories: {
      all: 'Toutes les galeries',
      knee: 'Genou',
      muscles: 'Musculature',
      trauma: 'Fractures & Traumatologie',
    },
    interactiveHint: 'Faites glisser pour pivoter à 360° • Molette pour zoomer',
    galleryHeading: 'Galerie de Modèles Anatomiques',
    activeBadge: 'Modèle actif',
    viewModelBtn: 'Ouvrir dans le simulateur',
    prevBtn: 'Modèle précédent',
    nextBtn: 'Modèle suivant',
    expandBtn: 'Agrandir le simulateur',
    closeModal: 'Fermer la vue agrandie',
    bookBtn: 'Prendre rendez-vous',
    consentTitle: 'Simulateur 3D Interactif',
    consentDesc:
      'Le rendu 3D interactif est désactivé selon vos préférences de confidentialité pour les médias externes.',
    consentBtn: 'Activer le simulateur 3D',
  },
};

const LANG_BUTTONS: { code: Language; label: string; aria: string }[] = [
  { code: 'pt', label: 'PT-BR', aria: 'Traduzir página para Português (Brasil)' },
  { code: 'en', label: 'EN', aria: 'Translate page to English' },
  { code: 'es', label: 'ES', aria: 'Traducir página al Español' },
  { code: 'fr', label: 'FR', aria: 'Traduire la page en Français' },
];

function buildCleanViewerUrl(uid: string): string {
  const params = new URLSearchParams({
    autostart: '1',
    preload: '1',
    ui_controls: '0',
    ui_infos: '0',
    ui_inspector: '0',
    ui_stop: '0',
    ui_watermark: '0',
    ui_watermark_link: '0',
    ui_ar: '0',
    ui_help: '0',
    ui_settings: '0',
    ui_vr: '0',
    ui_fullscreen: '0',
    ui_annotations: '0',
    ui_hint: '0',
    ui_theme: 'dark',
    dnt: '1',
  });
  return `https://sketchfab.com/models/${uid}/embed?${params.toString()}`;
}

interface SimulatorGalleryProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBookConsultation: () => void;
  externalMediaAllowed?: boolean;
}

export function SimulatorGallery({
  lang,
  onChangeLang,
  onBookConsultation,
  externalMediaAllowed = true,
}: SimulatorGalleryProps) {
  const copy = SIMULATOR_COPY[lang] ?? SIMULATOR_COPY.pt;
  const stageRef = useRef<HTMLDivElement>(null);

  const [category, setCategory] = useState<ModelCategory>('all');
  const [activeUid, setActiveUid] = useState<string>(SIMULATOR_MODELS[0].uid);
  const [expanded, setExpanded] = useState(false);
  const [manualConsentLoaded, setManualConsentLoaded] = useState(false);

  const filteredModels = useMemo(() => {
    if (category === 'all') return SIMULATOR_MODELS;
    return SIMULATOR_MODELS.filter((m) => m.category === category);
  }, [category]);

  const activeModel = useMemo(
    () => SIMULATOR_MODELS.find((m) => m.uid === activeUid) ?? SIMULATOR_MODELS[0],
    [activeUid]
  );

  const activeIndex = SIMULATOR_MODELS.findIndex((m) => m.uid === activeModel.uid);
  const canRender3D = externalMediaAllowed || manualConsentLoaded;

  const selectModel = (uid: string, scrollIntoStage = false) => {
    setActiveUid(uid);
    if (scrollIntoStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const stepModel = (dir: -1 | 1) => {
    const nextIdx =
      (activeIndex + dir + SIMULATOR_MODELS.length) % SIMULATOR_MODELS.length;
    setActiveUid(SIMULATOR_MODELS[nextIdx].uid);
  };

  const categoryTabs: { id: ModelCategory; icon: typeof Layers }[] = [
    { id: 'all', icon: Layers },
    { id: 'knee', icon: Activity },
    { id: 'muscles', icon: Box },
    { id: 'trauma', icon: Bone },
  ];

  const renderCleanViewport = (heightClass: string) => {
    if (!canRender3D) {
      return (
        <div
          className={`relative w-full ${heightClass} rounded-xl overflow-hidden bg-[#061826] border border-[#0B3954]/20 flex flex-col items-center justify-center p-6 text-center`}
        >
          <img
            src={activeModel.thumbnail}
            alt={activeModel.title[lang]}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-30 blur-[2px]"
          />
          <div className="relative z-10 max-w-md space-y-3 bg-[#061826]/80 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white">
            <Rotate3d className="w-8 h-8 text-[#D4B46A] mx-auto" strokeWidth={1.65} aria-hidden="true" />
            <p className="text-sm font-semibold">{copy.consentTitle}</p>
            <p className="text-xs text-[#CBD9E4] leading-relaxed">{copy.consentDesc}</p>
            <button
              type="button"
              onClick={() => setManualConsentLoaded(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Rotate3d className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.consentBtn}</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative w-full ${heightClass} rounded-xl overflow-hidden bg-[#061826] border border-[#0B3954]/15 dark:border-white/15 shadow-inner`}
      >
        {/* Edge-cropped clean 3D stage: suppresses any residual Sketchfab top/bottom bars */}
        <iframe
          key={activeModel.uid}
          src={buildCleanViewerUrl(activeModel.uid)}
          title={activeModel.title[lang]}
          allow="autoplay; fullscreen; xr-spatial-tracking"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute left-0 -top-11 w-full h-[calc(100%+88px)] border-0"
        />
      </div>
    );
  };

  return (
    <section
      id="simulador-3d"
      className="py-16 md:py-20 bg-[#F4F9FC] dark:bg-[#081520] border-t border-[#0B3954]/10 dark:border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
        {/* Top Header + Flag Page Translator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A]">
              <Rotate3d className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.kicker}</span>
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B3954] dark:text-white tracking-tight">
              {copy.title}
            </h2>
            <p className="text-sm md:text-base text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {/* Flag Translator Bar (prominent PT-BR Brazil flag + international flags) */}
          <div className="inline-flex flex-wrap items-center gap-2 bg-white dark:bg-[#0F2333] border border-[#0B3954]/12 dark:border-white/15 rounded-xl px-3.5 py-2.5 shadow-sm self-start lg:self-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] pr-1">
              <Globe className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.translateLabel}</span>
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label={copy.translateLabel}>
              {LANG_BUTTONS.map(({ code, label, aria }) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-label={aria}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#087E8B] text-white shadow-sm ring-1 ring-[#087E8B]'
                        : 'bg-[#F4F9FC] dark:bg-white/5 text-[#0B3954] dark:text-[#CBD9E4] hover:bg-[#E8F2F8] dark:hover:bg-white/15'
                    }`}
                  >
                    <FlagIcon lang={code} className="w-4 h-3" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive 3D Simulator Stage */}
        <div
          ref={stageRef}
          className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/12 dark:border-white/12 rounded-2xl p-4 sm:p-6 space-y-4 shadow-sm"
        >
          {/* Custom Clinic Viewer Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                  <Box className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{copy.categories[activeModel.category]}</span>
                </span>
                <span className="text-[#0B3954]/30 dark:text-white/25">•</span>
                <span className="text-[11px] font-medium text-[#1F2937]/65 dark:text-[#BFD7EA] tabular-nums">
                  {activeIndex + 1} / {SIMULATOR_MODELS.length}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#0B3954] dark:text-white">
                {activeModel.title[lang]}
              </h3>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => stepModel(-1)}
                aria-label={copy.prevBtn}
                title={copy.prevBtn}
                className="p-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white hover:border-[#087E8B] hover:text-[#087E8B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepModel(1)}
                aria-label={copy.nextBtn}
                title={copy.nextBtn}
                className="p-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white hover:border-[#087E8B] hover:text-[#087E8B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label={copy.expandBtn}
                title={copy.expandBtn}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-xs font-semibold text-[#0B3954] dark:text-white hover:border-[#087E8B] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" />
                <span className="hidden sm:inline">{copy.expandBtn}</span>
              </button>
            </div>
          </div>

          {/* 3D Canvas Viewport */}
          {renderCleanViewport('h-[320px] sm:h-[420px] md:h-[480px]')}

          {/* Custom Clinic Footer Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 border-t border-[#0B3954]/10 dark:border-white/10">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
                {activeModel.description[lang]}
              </p>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#087E8B] dark:text-[#D4B46A]">
                <MousePointerClick className="w-3.5 h-3.5 shrink-0" strokeWidth={1.65} aria-hidden="true" />
                <span>{copy.interactiveHint}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.bookBtn}</span>
            </button>
          </div>
        </div>

        {/* Anatomical Galleries Filter + Thumbnail Cards (No Sketchfab Player Chrome) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="inline-flex items-center gap-2 text-lg font-semibold text-[#0B3954] dark:text-white">
              <Layers className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.galleryHeading}</span>
            </h3>

            <div
              role="tablist"
              aria-label={copy.galleryHeading}
              className="flex flex-wrap gap-2"
            >
              {categoryTabs.map(({ id, icon: TabIcon }) => {
                const selected = category === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0B3954] dark:bg-[#087E8B] border-[#0B3954] dark:border-[#087E8B] text-white shadow-sm'
                        : 'bg-white dark:bg-[#0F2333] border-[#0B3954]/12 dark:border-white/12 text-[#0B3954] dark:text-[#CBD9E4] hover:border-[#087E8B]'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.categories[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredModels.map((model) => {
              const isSelected = model.uid === activeModel.uid;
              return (
                <button
                  key={model.uid}
                  type="button"
                  onClick={() => selectModel(model.uid, true)}
                  className={`group flex flex-col rounded-2xl overflow-hidden text-left border transition-all cursor-pointer bg-white dark:bg-[#0F2333] ${
                    isSelected
                      ? 'border-[#087E8B] ring-2 ring-[#087E8B]/25 shadow-md'
                      : 'border-[#0B3954]/10 dark:border-white/10 hover:border-[#087E8B]/50 hover:shadow-md'
                  }`}
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#061826]">
                    <img
                      src={model.thumbnail}
                      alt={model.title[lang]}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061826]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white">
                      <Rotate3d className="w-3.5 h-3.5 text-[#D4B46A]" strokeWidth={1.75} aria-hidden="true" />
                      <span>{isSelected ? copy.activeBadge : copy.viewModelBtn}</span>
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between p-4 space-y-2">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                        {copy.categories[model.category]}
                      </p>
                      <h4 className="text-sm font-semibold text-[#0B3954] dark:text-white leading-snug">
                        {model.title[lang]}
                      </h4>
                      <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed line-clamp-3">
                        {model.description[lang]}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expanded Full-Viewport 3D Simulator Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModel.title[lang]}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setExpanded(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-white dark:bg-[#0B1E2D] border border-[#0B3954]/20 dark:border-white/15 rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                  {copy.categories[activeModel.category]}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-[#0B3954] dark:text-white">
                  {activeModel.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label={copy.closeModal}
                className="p-2 rounded-lg bg-[#F4F9FC] dark:bg-white/10 text-[#0B3954] dark:text-white hover:bg-[#E8F2F8] dark:hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {renderCleanViewport('h-[60vh] sm:h-[68vh]')}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#1F2937]/80 dark:text-[#CBD9E4]">
                {activeModel.description[lang]}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepModel(-1)}
                  aria-label={copy.prevBtn}
                  className="p-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white hover:border-[#087E8B] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepModel(1)}
                  aria-label={copy.nextBtn}
                  className="p-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white hover:border-[#087E8B] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
