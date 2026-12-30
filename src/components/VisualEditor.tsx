import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Pencil,
  Plus,
  Rocket,
  RotateCcw,
  Save,
  Sliders,
  Trash2,
  Type,
  X,
} from 'lucide-react';
import {
  createDefaultBlock,
  type BlockTone,
  type CustomBlock,
  type CustomBlockType,
  type SiteContentPayload,
} from '../lib/siteContent';
import type { RoutePath } from './Header';

const PAGE_LABELS: Record<RoutePath, string> = {
  '/': 'Início (Home)',
  '/sobre/quem-sou': 'Sobre · Quem Sou?',
  '/sobre/experiencia': 'Sobre · +40 Anos de Experiência',
  '/sobre/locais': 'Sobre · Onde Atuo',
  '/sobre/tour-360': 'Tour em Vídeo',
  '/servicos': 'Serviços',
  '/agendamento': 'Agendamento',
  '/depoimentos': 'Depoimentos',
  '/contato': 'Contato',
  '/privacidade': 'Política de Privacidade',
  '/cookies': 'Política de Cookies',
};

const BLOCK_PALETTE: Array<{
  type: CustomBlockType;
  label: string;
  desc: string;
  icon: typeof Type;
}> = [
  { type: 'text', label: 'Texto', desc: 'Título e parágrafo livre', icon: Type },
  { type: 'banner', label: 'Banner', desc: 'Aviso de destaque com botão', icon: LayoutGrid },
  { type: 'image-text', label: 'Imagem + Texto', desc: 'Foto lateral e descrição', icon: ImageIcon },
  { type: 'cards', label: 'Grade de Cards', desc: '3 destaques lado a lado', icon: LayoutGrid },
  { type: 'cta', label: 'Chamada / CTA', desc: 'Convite direto para agendar', icon: Rocket },
];

interface VisualEditorProps {
  active: boolean;
  currentRoute: RoutePath;
  content: SiteContentPayload;
  dirty: boolean;
  saving: boolean;
  publishing: boolean;
  statusMsg: string;
  selectedBlockId: string | null;
  onSelectBlock: (id: string | null) => void;
  onChangeContent: (next: SiteContentPayload) => void;
  onNavigate: (route: RoutePath) => void;
  onSaveDraft: () => void;
  onPublish: (message: string) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export function VisualEditor({
  active,
  currentRoute,
  content,
  dirty,
  saving,
  publishing,
  statusMsg,
  selectedBlockId,
  onSelectBlock,
  onChangeContent,
  onNavigate,
  onSaveDraft,
  onPublish,
  onResetDefaults,
  onClose,
}: VisualEditorProps) {
  const [tab, setTab] = useState<'blocks' | 'content' | 'sections'>('blocks');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [publishNote, setPublishNote] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!active) return null;

  const pageBlocks = content.customBlocks.filter((b) => b.page === currentRoute);
  const selectedBlock = content.customBlocks.find((b) => b.id === selectedBlockId) || null;

  const updateOverride = (key: keyof SiteContentPayload['overrides'], value: string) => {
    onChangeContent({
      ...content,
      overrides: {
        ...content.overrides,
        [key]: value,
      },
    });
  };

  const addBlock = (type: CustomBlockType) => {
    const newBlock = createDefaultBlock(type, currentRoute);
    onChangeContent({
      ...content,
      customBlocks: [...content.customBlocks, newBlock],
    });
    onSelectBlock(newBlock.id);
    setTab('blocks');
  };

  const updateBlock = (id: string, patch: Partial<CustomBlock>) => {
    onChangeContent({
      ...content,
      customBlocks: content.customBlocks.map((b) =>
        b.id === id ? { ...b, ...patch } : b
      ),
    });
  };

  const deleteBlock = (id: string) => {
    onChangeContent({
      ...content,
      customBlocks: content.customBlocks.filter((b) => b.id !== id),
    });
    if (selectedBlockId === id) onSelectBlock(null);
  };

  const duplicateBlock = (id: string) => {
    const target = content.customBlocks.find((b) => b.id === id);
    if (!target) return;
    const copy: CustomBlock = {
      ...target,
      id: `blk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      title: `${target.title} (cópia)`.slice(0, 160),
      items: target.items ? target.items.map((i) => ({ ...i })) : undefined,
    };
    const idx = content.customBlocks.findIndex((b) => b.id === id);
    const next = [...content.customBlocks];
    next.splice(idx + 1, 0, copy);
    onChangeContent({ ...content, customBlocks: next });
    onSelectBlock(copy.id);
  };

  const moveBlock = (id: string, dir: 'up' | 'down') => {
    const pageIndices = content.customBlocks
      .map((b, i) => (b.page === currentRoute ? i : -1))
      .filter((i) => i >= 0);
    const currentPos = pageIndices.findIndex(
      (globalIdx) => content.customBlocks[globalIdx].id === id
    );
    if (currentPos < 0) return;
    const targetPos = dir === 'up' ? currentPos - 1 : currentPos + 1;
    if (targetPos < 0 || targetPos >= pageIndices.length) return;
    const a = pageIndices[currentPos];
    const b = pageIndices[targetPos];
    const next = [...content.customBlocks];
    [next[a], next[b]] = [next[b], next[a]];
    onChangeContent({ ...content, customBlocks: next });
  };

  const inputClass =
    'w-full px-3 py-2 rounded-lg text-xs border border-[#0B3954]/15 dark:border-white/15 bg-white dark:bg-[#081520] text-[#1F2937] dark:text-white outline-none focus:border-[#087E8B]';

  return (
    <>
      {/* Top Docked Editor Toolbar */}
      <div className="fixed top-0 inset-x-0 z-[70] h-14 bg-[#0B3954] text-white border-b border-white/15 shadow-lg px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer shrink-0"
          >
            <Pencil className="w-3.5 h-3.5 text-[#D4B46A]" />
            <span className="hidden sm:inline">Editor Visual</span>
          </button>

          <select
            value={currentRoute}
            onChange={(e) => {
              onSelectBlock(null);
              onNavigate(e.target.value as RoutePath);
            }}
            aria-label="Página em edição"
            className="text-xs font-medium bg-white/10 border border-white/20 rounded-lg px-2.5 py-1.5 text-white outline-none max-w-[190px]"
          >
            {(Object.keys(PAGE_LABELS) as RoutePath[]).map((r) => (
              <option key={r} value={r} className="text-[#0B3954]">
                {PAGE_LABELS[r]}
              </option>
            ))}
          </select>

          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#BFD7EA] truncate">
            {statusMsg ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                {statusMsg}
              </>
            ) : dirty ? (
              <span className="text-[#D4B46A]">Alterações não salvas</span>
            ) : (
              'Sincronizado'
            )}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={saving || publishing}
            onClick={onSaveDraft}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 text-xs font-semibold cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">Salvar rascunho</span>
          </button>

          <button
            type="button"
            disabled={saving || publishing}
            onClick={() =>
              onPublish(publishNote || 'Conteúdo atualizado pelo editor visual.')
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#087E8B] hover:bg-[#0AA0B0] disabled:opacity-50 text-xs font-semibold cursor-pointer"
          >
            {publishing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Rocket className="w-3.5 h-3.5 text-[#D4B46A]" />
            )}
            <span>Publicar</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            title="Sair do editor"
            aria-label="Sair do editor"
            className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Left Elementor-style Inspector Sidebar */}
      {sidebarOpen && (
        <aside className="fixed top-14 left-0 bottom-0 z-[65] w-[320px] max-w-[92vw] bg-white dark:bg-[#0B1E2D] border-r border-[#0B3954]/15 dark:border-white/15 shadow-2xl flex flex-col">
          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-[#0B3954]/10 dark:border-white/10 text-[11px] font-semibold">
            {(
              [
                ['blocks', 'Blocos', LayoutGrid],
                ['content', 'Conteúdo', Type],
                ['sections', 'Seções', Sliders],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`py-3 flex flex-col items-center gap-1 border-b-2 transition-colors cursor-pointer ${
                  tab === id
                    ? 'border-[#087E8B] text-[#087E8B] dark:text-[#D4B46A] bg-[#F4F9FC] dark:bg-white/5'
                    : 'border-transparent text-[#1F2937]/65 dark:text-[#CBD9E4]/75 hover:text-[#0B3954]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Sidebar Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {tab === 'blocks' && (
              <>
                {selectedBlock ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#0B3954]/10 dark:border-white/10">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3954] dark:text-white">
                        Editar Bloco
                      </h3>
                      <button
                        type="button"
                        onClick={() => onSelectBlock(null)}
                        className="text-xs text-[#087E8B] hover:underline cursor-pointer"
                      >
                        Voltar
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                        Subtítulo / Kicker
                      </label>
                      <input
                        type="text"
                        value={selectedBlock.subtitle || ''}
                        onChange={(e) =>
                          updateBlock(selectedBlock.id, { subtitle: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                        Título
                      </label>
                      <input
                        type="text"
                        value={selectedBlock.title}
                        onChange={(e) =>
                          updateBlock(selectedBlock.id, { title: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    {selectedBlock.type !== 'cards' && (
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                          Texto
                        </label>
                        <textarea
                          rows={4}
                          value={selectedBlock.body}
                          onChange={(e) =>
                            updateBlock(selectedBlock.id, { body: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                        Estilo / Fundo
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['light', 'teal', 'navy'] as BlockTone[]).map((tone) => (
                          <button
                            key={tone}
                            type="button"
                            onClick={() => updateBlock(selectedBlock.id, { tone })}
                            className={`py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                              (selectedBlock.tone || 'light') === tone
                                ? 'border-[#087E8B] bg-[#087E8B] text-white'
                                : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-white'
                            }`}
                          >
                            {tone === 'light' ? 'Claro' : tone === 'teal' ? 'Teal' : 'Petróleo'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedBlock.type === 'image-text' && (
                      <>
                        <div className="space-y-1">
                          <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                            URL da Imagem
                          </label>
                          <input
                            type="text"
                            value={selectedBlock.imageUrl || ''}
                            placeholder="https://... ou /assets/..."
                            onChange={(e) =>
                              updateBlock(selectedBlock.id, { imageUrl: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {(['left', 'right'] as const).map((pos) => (
                            <button
                              key={pos}
                              type="button"
                              onClick={() =>
                                updateBlock(selectedBlock.id, { imagePosition: pos })
                              }
                              className={`py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                                (selectedBlock.imagePosition || 'left') === pos
                                  ? 'border-[#087E8B] bg-[#E8F2F8] text-[#0B3954]'
                                  : 'border-[#0B3954]/15 dark:border-white/15 text-[#1F2937] dark:text-white'
                              }`}
                            >
                              {pos === 'left' ? 'Imagem à esquerda' : 'Imagem à direita'}
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {selectedBlock.type === 'cards' && (
                      <div className="space-y-3">
                        {(selectedBlock.items || []).map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-[#F4F9FC] dark:bg-white/5 border border-[#0B3954]/10 space-y-2"
                          >
                            <p className="text-[10px] font-bold uppercase text-[#087E8B]">
                              Card {idx + 1}
                            </p>
                            <input
                              type="text"
                              value={item.title}
                              placeholder="Título do card"
                              onChange={(e) => {
                                const nextItems = [...(selectedBlock.items || [])];
                                nextItems[idx] = { ...item, title: e.target.value };
                                updateBlock(selectedBlock.id, { items: nextItems });
                              }}
                              className={inputClass}
                            />
                            <textarea
                              rows={2}
                              value={item.desc}
                              placeholder="Descrição"
                              onChange={(e) => {
                                const nextItems = [...(selectedBlock.items || [])];
                                nextItems[idx] = { ...item, desc: e.target.value };
                                updateBlock(selectedBlock.id, { items: nextItems });
                              }}
                              className={inputClass}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedBlock.type !== 'cards' && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                            Texto do Botão
                          </label>
                          <input
                            type="text"
                            value={selectedBlock.buttonLabel || ''}
                            placeholder="Opcional"
                            onChange={(e) =>
                              updateBlock(selectedBlock.id, { buttonLabel: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                            Link / Rota
                          </label>
                          <input
                            type="text"
                            value={selectedBlock.buttonUrl || ''}
                            placeholder="/agendamento"
                            onChange={(e) =>
                              updateBlock(selectedBlock.id, { buttonUrl: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-3 border-t border-[#0B3954]/10 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => duplicateBlock(selectedBlock.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-xs font-semibold text-[#0B3954] dark:text-white cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Duplicar
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBlock(selectedBlock.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Excluir
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                        Adicionar bloco em {PAGE_LABELS[currentRoute]}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {BLOCK_PALETTE.map(({ type, label, desc, icon: Icon }) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => addBlock(type)}
                            className="p-3 rounded-xl border border-[#0B3954]/10 dark:border-white/10 bg-[#F4F9FC] dark:bg-white/5 hover:border-[#087E8B] text-left transition-colors cursor-pointer space-y-1"
                          >
                            <div className="flex items-center justify-between text-[#087E8B] dark:text-[#D4B46A]">
                              <Icon className="w-4 h-4" />
                              <Plus className="w-3.5 h-3.5" />
                            </div>
                            <p className="text-xs font-semibold text-[#0B3954] dark:text-white">
                              {label}
                            </p>
                            <p className="text-[10px] text-[#1F2937]/65 dark:text-[#CBD9E4]/75 leading-tight">
                              {desc}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#0B3954]/10 dark:border-white/10">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B3954] dark:text-[#BFD7EA]">
                        Blocos nesta página ({pageBlocks.length})
                      </p>
                      {pageBlocks.length === 0 ? (
                        <p className="text-xs text-[#1F2937]/60 dark:text-[#CBD9E4]/70">
                          Nenhum bloco extra nesta página ainda. Escolha um modelo acima.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {pageBlocks.map((b, idx) => (
                            <div
                              key={b.id}
                              className="p-2.5 rounded-xl border border-[#0B3954]/10 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-between gap-2"
                            >
                              <button
                                type="button"
                                onClick={() => onSelectBlock(b.id)}
                                className="flex-1 text-left min-w-0 cursor-pointer"
                              >
                                <p className="text-xs font-semibold text-[#0B3954] dark:text-white truncate">
                                  {b.title}
                                </p>
                                <p className="text-[10px] text-[#087E8B] dark:text-[#D4B46A]">
                                  {b.type} {!b.visible ? '· oculto' : ''}
                                </p>
                              </button>
                              <div className="flex items-center gap-0.5 shrink-0">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  onClick={() => moveBlock(b.id, 'up')}
                                  className="p-1 text-[#0B3954] dark:text-white disabled:opacity-25 cursor-pointer"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === pageBlocks.length - 1}
                                  onClick={() => moveBlock(b.id, 'down')}
                                  className="p-1 text-[#0B3954] dark:text-white disabled:opacity-25 cursor-pointer"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateBlock(b.id, { visible: !b.visible })}
                                  className="p-1 text-[#0B3954] dark:text-white cursor-pointer"
                                >
                                  {b.visible ? (
                                    <Eye className="w-3.5 h-3.5" />
                                  ) : (
                                    <EyeOff className="w-3.5 h-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteBlock(b.id)}
                                  className="p-1 text-red-500 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {tab === 'content' && (
              <div className="space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                  Textos e Imagens Principais
                </p>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Kicker (linha acima do título)
                  </label>
                  <input
                    type="text"
                    value={content.overrides.heroKicker || ''}
                    placeholder="Padrão do idioma"
                    onChange={(e) => updateOverride('heroKicker', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Título principal
                  </label>
                  <input
                    type="text"
                    value={content.overrides.heroTitleLine1 || ''}
                    placeholder="Cuidado ortopédico"
                    onChange={(e) => updateOverride('heroTitleLine1', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Destaque do título (itálico)
                  </label>
                  <input
                    type="text"
                    value={content.overrides.heroTitleEmphasis || ''}
                    placeholder="preciso, humano e seguro"
                    onChange={(e) => updateOverride('heroTitleEmphasis', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Subtítulo do Hero
                  </label>
                  <textarea
                    rows={3}
                    value={content.overrides.heroSubtitle || ''}
                    placeholder="Deixe vazio para usar o texto padrão"
                    onChange={(e) => updateOverride('heroSubtitle', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                      Botão Primário
                    </label>
                    <input
                      type="text"
                      value={content.overrides.heroPrimaryCta || ''}
                      placeholder="Agendar consulta"
                      onChange={(e) => updateOverride('heroPrimaryCta', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                      Botão Secundário
                    </label>
                    <input
                      type="text"
                      value={content.overrides.heroSecondaryCta || ''}
                      placeholder="Tour 360º"
                      onChange={(e) => updateOverride('heroSecondaryCta', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA] block">
                    Mídia padrão do Banner
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['video', 'Vídeo em loop'],
                        ['photo', 'Foto estática'],
                      ] as const
                    ).map(([mode, label]) => {
                      const active = (content.overrides.heroMediaMode || 'video') === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => updateOverride('heroMediaMode', mode)}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#087E8B] border-[#087E8B] text-white'
                              : 'bg-white dark:bg-white/5 border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#F4F9FC] dark:hover:bg-white/10'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-[#1F2937]/60 dark:text-[#BFD7EA]/70">
                    Visitantes também podem alternar entre vídeo e foto diretamente no banner.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Vídeo MP4 ou Imagem do Banner (URL)
                  </label>
                  <input
                    type="text"
                    value={content.overrides.bannerImageUrl || ''}
                    placeholder="Deixe vazio para usar o vídeo padrão"
                    onChange={(e) => updateOverride('bannerImageUrl', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Foto do Card Principal (URL)
                  </label>
                  <input
                    type="text"
                    value={content.overrides.heroPortraitUrl || ''}
                    placeholder="/assets/aistudio/WhatsApp_Image_2026-12-28_at_18.04.36_32c4db0c.jpeg"
                    onChange={(e) => updateOverride('heroPortraitUrl', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                    Contato e Redes
                  </p>
                  <input
                    type="text"
                    value={content.overrides.contactPhone || ''}
                    placeholder="Telefone: (32) 3228-9999"
                    onChange={(e) => updateOverride('contactPhone', e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={content.overrides.contactEmail || ''}
                    placeholder="E-mail: cmrb@cmrbjf.com.br"
                    onChange={(e) => updateOverride('contactEmail', e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={content.overrides.whatsappUrl || ''}
                    placeholder="Link do WhatsApp"
                    onChange={(e) => updateOverride('whatsappUrl', e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={content.overrides.instagramUrl || ''}
                    placeholder="Link do Instagram"
                    onChange={(e) => updateOverride('instagramUrl', e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={content.overrides.facebookUrl || ''}
                    placeholder="Link do Facebook"
                    onChange={(e) => updateOverride('facebookUrl', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {tab === 'sections' && (
              <div className="space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#D4B46A]">
                  Visibilidade de Seções
                </p>

                {(
                  [
                    ['showParallaxBanner', 'Banner Parallax no topo da Home'],
                    ['showQuickCards', 'Cards de acesso rápido na Home'],
                    ['showInstagramFeed', 'Feed do Instagram em todas as páginas'],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#0B3954]/10 dark:border-white/10 bg-[#F4F9FC] dark:bg-white/5 cursor-pointer"
                  >
                    <span className="text-xs font-medium text-[#0B3954] dark:text-white">
                      {label}
                    </span>
                    <input
                      type="checkbox"
                      checked={content.visibility[key]}
                      onChange={(e) =>
                        onChangeContent({
                          ...content,
                          visibility: {
                            ...content.visibility,
                            [key]: e.target.checked,
                          },
                        })
                      }
                      className="w-4 h-4 accent-[#087E8B]"
                    />
                  </label>
                ))}

                <div className="space-y-2 pt-3 border-t border-[#0B3954]/10 dark:border-white/10">
                  <label className="text-[11px] font-semibold text-[#0B3954] dark:text-[#BFD7EA]">
                    Nota ao publicar (mostrada no aviso de atualização)
                  </label>
                  <input
                    type="text"
                    value={publishNote}
                    placeholder="Ex.: Novos horários e orientações publicados"
                    onChange={(e) => setPublishNote(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="pt-4 border-t border-[#0B3954]/10 dark:border-white/10 space-y-2">
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-300 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Restaurar site ao padrão original
                    </button>
                  ) : (
                    <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 space-y-2">
                      <p className="text-xs text-red-700 dark:text-red-200 font-medium">
                        Tem certeza? Isso remove todos os blocos extras e textos editados.
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onResetDefaults();
                            setConfirmReset(false);
                          }}
                          className="flex-1 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Sim, restaurar
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="flex-1 py-1.5 rounded-lg border border-[#0B3954]/20 text-xs font-semibold text-[#0B3954] dark:text-white cursor-pointer"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
