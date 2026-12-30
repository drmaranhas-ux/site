import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bookmark,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Layers,
  Megaphone,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  sanitizeHref,
  type CustomBlock,
  type CustomBlockType,
} from '../lib/siteContent';
import type { RoutePath } from './Header';

const TYPE_LABEL: Record<CustomBlockType, string> = {
  text: 'Texto',
  banner: 'Banner',
  'image-text': 'Imagem + Texto',
  cards: 'Grade de Cards',
  cta: 'Chamada / CTA',
};

interface CustomBlocksRendererProps {
  blocks: CustomBlock[];
  currentRoute: RoutePath;
  editorActive: boolean;
  selectedBlockId: string | null;
  onSelectBlock: (id: string) => void;
  onMoveBlock: (id: string, dir: 'up' | 'down') => void;
  onDuplicateBlock: (id: string) => void;
  onToggleVisible: (id: string) => void;
  onDeleteBlock: (id: string) => void;
  onNavigate: (route: RoutePath) => void;
}

export function CustomBlocksRenderer({
  blocks,
  currentRoute,
  editorActive,
  selectedBlockId,
  onSelectBlock,
  onMoveBlock,
  onDuplicateBlock,
  onToggleVisible,
  onDeleteBlock,
  onNavigate,
}: CustomBlocksRendererProps) {
  const pageBlocks = blocks.filter(
    (b) => b.page === currentRoute && (b.visible || editorActive)
  );

  if (pageBlocks.length === 0) return null;

  const renderActionLink = (
    label?: string,
    url?: string,
    tone: CustomBlock['tone'] = 'light'
  ) => {
    const safeUrl = sanitizeHref(url);
    if (!label || !safeUrl) return null;

    const btnClass =
      tone === 'navy' || tone === 'teal'
        ? 'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#0B3954] hover:bg-[#F4F9FC] text-sm font-semibold transition-colors cursor-pointer'
        : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-semibold transition-colors cursor-pointer';

    if (safeUrl.startsWith('/')) {
      return (
        <a
          href={safeUrl}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(safeUrl as RoutePath);
          }}
          className={btnClass}
        >
          {label}
          <ArrowRight className="w-4 h-4" />
        </a>
      );
    }

    return (
      <a
        href={safeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={btnClass}
      >
        {label}
        <ArrowRight className="w-4 h-4" />
      </a>
    );
  };

  return (
    <div className="w-full">
      {pageBlocks.map((block, idx) => {
        const tone = block.tone || 'light';
        const isSelected = editorActive && selectedBlockId === block.id;

        const sectionBg =
          tone === 'navy'
            ? 'bg-[#0B3954] text-white'
            : tone === 'teal'
              ? 'bg-[#087E8B] text-white'
              : 'bg-[#F4F9FC] dark:bg-[#0F2333] text-[#1F2937] dark:text-[#E5EDF2]';

        const headingColor =
          tone === 'navy' || tone === 'teal'
            ? 'text-white'
            : 'text-[#0B3954] dark:text-white';

        const subtitleColor =
          tone === 'navy' || tone === 'teal'
            ? 'text-[#D4B46A]'
            : 'text-[#087E8B] dark:text-[#D4B46A]';

        const bodyColor =
          tone === 'navy' || tone === 'teal'
            ? 'text-white/90'
            : 'text-[#1F2937]/80 dark:text-[#CBD9E4]';

        return (
          <div
            key={block.id}
            onClick={() => editorActive && onSelectBlock(block.id)}
            className={`relative border-t border-[#0B3954]/8 dark:border-white/10 ${
              editorActive
                ? `cursor-pointer transition-all ${
                    isSelected
                      ? 'ring-2 ring-inset ring-[#087E8B] z-10'
                      : 'hover:ring-2 hover:ring-inset hover:ring-[#087E8B]/50'
                  }`
                : ''
            } ${!block.visible && editorActive ? 'opacity-45 grayscale' : ''}`}
          >
            {editorActive && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-2.5 right-3 z-20 flex flex-wrap items-center gap-1 rounded-lg bg-[#0B3954] text-white px-2 py-1 shadow-lg text-[11px] font-semibold"
              >
                <span className="px-1.5 text-[#D4B46A]">{TYPE_LABEL[block.type]}</span>
                {!block.visible && <span className="text-white/70">(Oculto)</span>}
                <button
                  type="button"
                  onClick={() => onSelectBlock(block.id)}
                  title="Editar bloco"
                  className="p-1 rounded hover:bg-white/15 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onMoveBlock(block.id, 'up')}
                  title="Mover para cima"
                  className="p-1 rounded hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === pageBlocks.length - 1}
                  onClick={() => onMoveBlock(block.id, 'down')}
                  title="Mover para baixo"
                  className="p-1 rounded hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDuplicateBlock(block.id)}
                  title="Duplicar bloco"
                  className="p-1 rounded hover:bg-white/15 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleVisible(block.id)}
                  title={block.visible ? 'Ocultar bloco' : 'Mostrar bloco'}
                  className="p-1 rounded hover:bg-white/15 cursor-pointer"
                >
                  {block.visible ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteBlock(block.id)}
                  title="Excluir bloco"
                  className="p-1 rounded text-red-300 hover:bg-red-500/30 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <section className={`py-12 md:py-16 ${sectionBg}`}>
              <div className="max-w-[1200px] mx-auto px-5 md:px-8">
                {block.type === 'text' && (
                  <div className="max-w-3xl space-y-3">
                    {block.subtitle && (
                      <p
                        className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${subtitleColor}`}
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{block.subtitle}</span>
                      </p>
                    )}
                    <h2
                      className={`font-display text-2xl sm:text-4xl font-semibold leading-tight ${headingColor}`}
                    >
                      {block.title}
                    </h2>
                    {block.body && (
                      <p
                        className={`text-sm md:text-base leading-relaxed whitespace-pre-line ${bodyColor}`}
                      >
                        {block.body}
                      </p>
                    )}
                    {block.buttonLabel && block.buttonUrl && (
                      <div className="pt-2">
                        {renderActionLink(block.buttonLabel, block.buttonUrl, tone)}
                      </div>
                    )}
                  </div>
                )}

                {(block.type === 'banner' || block.type === 'cta') && (
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-2xl space-y-2">
                      {block.subtitle && (
                        <p
                          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${subtitleColor}`}
                        >
                          <Megaphone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span>{block.subtitle}</span>
                        </p>
                      )}
                      <h2
                        className={`font-display text-2xl sm:text-4xl font-semibold leading-tight ${headingColor}`}
                      >
                        {block.title}
                      </h2>
                      {block.body && (
                        <p className={`text-sm md:text-base leading-relaxed ${bodyColor}`}>
                          {block.body}
                        </p>
                      )}
                    </div>
                    {block.buttonLabel && block.buttonUrl && (
                      <div className="shrink-0">
                        {renderActionLink(block.buttonLabel, block.buttonUrl, tone)}
                      </div>
                    )}
                  </div>
                )}

                {block.type === 'image-text' && (
                  <div className="grid md:grid-cols-12 gap-8 items-center">
                    <div
                      className={`md:col-span-5 ${
                        block.imagePosition === 'right' ? 'md:order-2' : ''
                      }`}
                    >
                      {sanitizeHref(block.imageUrl) && (
                        <div className="rounded-2xl overflow-hidden border border-[#0B3954]/10 aspect-[4/3] bg-white/50">
                          <img
                            src={sanitizeHref(block.imageUrl)}
                            alt={block.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <div className="md:col-span-7 space-y-3">
                      {block.subtitle && (
                        <p
                          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${subtitleColor}`}
                        >
                          <Bookmark className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span>{block.subtitle}</span>
                        </p>
                      )}
                      <h2
                        className={`font-display text-2xl sm:text-4xl font-semibold leading-tight ${headingColor}`}
                      >
                        {block.title}
                      </h2>
                      {block.body && (
                        <p
                          className={`text-sm md:text-base leading-relaxed whitespace-pre-line ${bodyColor}`}
                        >
                          {block.body}
                        </p>
                      )}
                      {block.buttonLabel && block.buttonUrl && (
                        <div className="pt-2">
                          {renderActionLink(block.buttonLabel, block.buttonUrl, tone)}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {block.type === 'cards' && (
                  <div className="space-y-7">
                    <div className="max-w-2xl space-y-1.5">
                      {block.subtitle && (
                        <p
                          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${subtitleColor}`}
                        >
                          <Layers className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span>{block.subtitle}</span>
                        </p>
                      )}
                      <h2
                        className={`font-display text-2xl sm:text-4xl font-semibold leading-tight ${headingColor}`}
                      >
                        {block.title}
                      </h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {(block.items || []).map((item, i) => (
                        <div
                          key={i}
                          className={`rounded-2xl p-6 border ${
                            tone === 'navy' || tone === 'teal'
                              ? 'bg-white/10 border-white/15 text-white'
                              : 'bg-white dark:bg-[#0B1E2D] border-[#0B3954]/10 dark:border-white/10'
                          }`}
                        >
                          <h3 className={`inline-flex items-center gap-2 text-base font-semibold mb-1.5 ${headingColor}`}>
                            <Bookmark
                              className={`w-4 h-4 shrink-0 ${subtitleColor}`}
                              strokeWidth={1.65}
                              aria-hidden="true"
                            />
                            <span>{item.title}</span>
                          </h3>
                          <p className={`text-sm leading-relaxed ${bodyColor}`}>{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        );
      })}
    </div>
  );
}
