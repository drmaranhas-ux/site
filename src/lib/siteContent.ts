import { doc, getDoc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type { RoutePath } from '../components/Header';

export type CustomBlockType = 'text' | 'banner' | 'image-text' | 'cards' | 'cta';
export type BlockTone = 'light' | 'navy' | 'teal';

export interface CustomBlockCardItem {
  title: string;
  desc: string;
}

export interface CustomBlock {
  id: string;
  page: RoutePath;
  type: CustomBlockType;
  visible: boolean;
  title: string;
  subtitle?: string;
  body: string;
  imageUrl?: string;
  imagePosition?: 'left' | 'right';
  tone?: BlockTone;
  buttonLabel?: string;
  buttonUrl?: string;
  items?: CustomBlockCardItem[];
}

export interface SiteTextOverrides {
  heroKicker?: string;
  heroTitleLine1?: string;
  heroTitleEmphasis?: string;
  heroSubtitle?: string;
  heroPrimaryCta?: string;
  heroSecondaryCta?: string;
  bannerImageUrl?: string;
  heroPortraitUrl?: string;
  heroMediaMode?: 'video' | 'photo';
  contactPhone?: string;
  contactEmail?: string;
  contactAddressLine1?: string;
  contactAddressLine2?: string;
  whatsappUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

export interface SiteVisibility {
  showParallaxBanner: boolean;
  showQuickCards: boolean;
  showInstagramFeed: boolean;
}

export interface SiteContentPayload {
  overrides: SiteTextOverrides;
  visibility: SiteVisibility;
  customBlocks: CustomBlock[];
}

export const DEFAULT_SITE_CONTENT: SiteContentPayload = {
  overrides: {},
  visibility: {
    showParallaxBanner: true,
    showQuickCards: true,
    showInstagramFeed: true,
  },
  customBlocks: [],
};

export const VALID_PAGE_ROUTES: RoutePath[] = [
  '/',
  '/sobre/quem-sou',
  '/sobre/experiencia',
  '/sobre/locais',
  '/sobre/tour-360',
  '/servicos',
  '/agendamento',
  '/depoimentos',
  '/contato',
  '/privacidade',
  '/cookies',
];

export function sanitizeHref(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed.slice(0, 500);
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed.slice(0, 500);
  return '';
}

function clampStr(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export function sanitizePayload(raw: unknown): SiteContentPayload {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_SITE_CONTENT;
  }
  const obj = raw as Record<string, unknown>;
  const rawOverrides =
    obj.overrides && typeof obj.overrides === 'object'
      ? (obj.overrides as Record<string, unknown>)
      : {};

  const overrides: SiteTextOverrides = {};
  type StringOverrideKey = Exclude<keyof SiteTextOverrides, 'heroMediaMode'>;

  const textKeys: Array<[StringOverrideKey, number]> = [
    ['heroKicker', 120],
    ['heroTitleLine1', 120],
    ['heroTitleEmphasis', 120],
    ['heroSubtitle', 400],
    ['heroPrimaryCta', 60],
    ['heroSecondaryCta', 60],
    ['contactPhone', 40],
    ['contactEmail', 120],
    ['contactAddressLine1', 160],
    ['contactAddressLine2', 160],
  ];
  for (const [k, max] of textKeys) {
    const v = clampStr(rawOverrides[k], max);
    if (v) overrides[k] = v;
  }

  const urlKeys: StringOverrideKey[] = [
    'bannerImageUrl',
    'heroPortraitUrl',
    'whatsappUrl',
    'instagramUrl',
    'facebookUrl',
  ];
  for (const k of urlKeys) {
    const safe = sanitizeHref(typeof rawOverrides[k] === 'string' ? rawOverrides[k] : '');
    if (safe) overrides[k] = safe;
  }

  if (rawOverrides.heroMediaMode === 'video' || rawOverrides.heroMediaMode === 'photo') {
    overrides.heroMediaMode = rawOverrides.heroMediaMode;
  }

  const rawVis =
    obj.visibility && typeof obj.visibility === 'object'
      ? (obj.visibility as Record<string, unknown>)
      : {};
  const visibility: SiteVisibility = {
    showParallaxBanner:
      typeof rawVis.showParallaxBanner === 'boolean' ? rawVis.showParallaxBanner : true,
    showQuickCards:
      typeof rawVis.showQuickCards === 'boolean' ? rawVis.showQuickCards : true,
    showInstagramFeed:
      typeof rawVis.showInstagramFeed === 'boolean' ? rawVis.showInstagramFeed : true,
  };

  const validTypes: CustomBlockType[] = ['text', 'banner', 'image-text', 'cards', 'cta'];
  const validTones: BlockTone[] = ['light', 'navy', 'teal'];

  const customBlocks: CustomBlock[] = Array.isArray(obj.customBlocks)
    ? obj.customBlocks
        .slice(0, 40)
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const b = item as Record<string, unknown>;
          const type = validTypes.includes(b.type as CustomBlockType)
            ? (b.type as CustomBlockType)
            : 'text';
          const page = VALID_PAGE_ROUTES.includes(b.page as RoutePath)
            ? (b.page as RoutePath)
            : '/';
          const tone = validTones.includes(b.tone as BlockTone)
            ? (b.tone as BlockTone)
            : 'light';
          const id = clampStr(b.id, 60) || `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
          const items = Array.isArray(b.items)
            ? b.items.slice(0, 6).map((c) => {
                const card = (c || {}) as Record<string, unknown>;
                return {
                  title: clampStr(card.title, 100),
                  desc: clampStr(card.desc, 300),
                };
              })
            : undefined;
          return {
            id,
            page,
            type,
            visible: typeof b.visible === 'boolean' ? b.visible : true,
            title: clampStr(b.title, 160),
            subtitle: clampStr(b.subtitle, 160),
            body: clampStr(b.body, 2000),
            imageUrl: sanitizeHref(typeof b.imageUrl === 'string' ? b.imageUrl : ''),
            imagePosition: b.imagePosition === 'right' ? 'right' : 'left',
            tone,
            buttonLabel: clampStr(b.buttonLabel, 60),
            buttonUrl: sanitizeHref(typeof b.buttonUrl === 'string' ? b.buttonUrl : ''),
            items,
          } as CustomBlock;
        })
        .filter((x): x is CustomBlock => x !== null)
    : [];

  return { overrides, visibility, customBlocks };
}

export function createDefaultBlock(type: CustomBlockType, page: RoutePath): CustomBlock {
  const id = `blk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  switch (type) {
    case 'banner':
      return {
        id,
        page,
        type,
        visible: true,
        title: 'Aviso importante do consultório',
        subtitle: 'Comunicado',
        body: 'Personalize este banner de destaque para informar novidades, horários especiais ou orientações aos pacientes.',
        tone: 'navy',
        buttonLabel: 'Agendar consulta',
        buttonUrl: '/agendamento',
      };
    case 'image-text':
      return {
        id,
        page,
        type,
        visible: true,
        title: 'Cuidado especializado e individualizado',
        subtitle: 'Destaque',
        body: 'Descreva aqui um diferencial do atendimento, equipamento, técnica cirúrgica ou orientação de reabilitação.',
        imageUrl: '/src/assets/images/svc_img_consultation_1798660189507.jpg',
        imagePosition: 'left',
        tone: 'light',
        buttonLabel: 'Saiba mais',
        buttonUrl: '/servicos',
      };
    case 'cards':
      return {
        id,
        page,
        type,
        visible: true,
        title: 'Diferenciais do atendimento',
        subtitle: 'Ortopedia e Traumatologia',
        body: '',
        tone: 'light',
        items: [
          { title: 'Avaliação precisa', desc: 'Consulta detalhada com escuta ativa e exame clínico completo.' },
          { title: 'Plano individual', desc: 'Conduta conservadora ou cirúrgica conforme necessidade real.' },
          { title: 'Acompanhamento', desc: 'Retornos planejados e orientação segura durante a recuperação.' },
        ],
      };
    case 'cta':
      return {
        id,
        page,
        type,
        visible: true,
        title: 'Pronto para agendar sua avaliação?',
        subtitle: 'Atendimento em Juiz de Fora',
        body: 'Escolha o melhor dia e horário no Centro Médico Rio Branco de forma rápida e online.',
        tone: 'teal',
        buttonLabel: 'Agendar agora',
        buttonUrl: '/agendamento',
      };
    case 'text':
    default:
      return {
        id,
        page,
        type: 'text',
        visible: true,
        title: 'Novo bloco de conteúdo',
        subtitle: 'Seção',
        body: 'Clique em editar para personalizar este texto livremente com informações úteis para os pacientes.',
        tone: 'light',
      };
  }
}

export async function loadPublishedSiteContent(): Promise<SiteContentPayload | null> {
  try {
    const snap = await getDoc(doc(db, 'site_content', 'published'));
    if (!snap.exists()) return null;
    const json = String(snap.data().payloadJson || '');
    if (!json) return null;
    return sanitizePayload(JSON.parse(json));
  } catch {
    return null;
  }
}

export async function loadAdminDraftContent(): Promise<SiteContentPayload | null> {
  try {
    const draftSnap = await getDoc(doc(db, 'site_content', 'draft'));
    if (draftSnap.exists()) {
      const json = String(draftSnap.data().payloadJson || '');
      if (json) return sanitizePayload(JSON.parse(json));
    }
    return await loadPublishedSiteContent();
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.GET, 'site_content/draft');
    } catch {
      // Logged
    }
    return null;
  }
}

function serializePayload(payload: SiteContentPayload): string {
  const safe = sanitizePayload(payload);
  const str = JSON.stringify(safe);
  if (str.length > 195000) {
    throw new Error('Conteúdo muito grande para salvar. Reduza textos ou blocos.');
  }
  return str;
}

export async function saveDraftSiteContent(
  payload: SiteContentPayload,
  userEmail: string
): Promise<string> {
  const version = `draft-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}`;
  await setDoc(doc(db, 'site_content', 'draft'), {
    payloadJson: serializePayload(payload),
    version,
    updatedBy: userEmail,
    updatedAt: serverTimestamp(),
  });
  return version;
}

export async function publishSiteContent(
  payload: SiteContentPayload,
  userEmail: string,
  publishMessage = 'Site atualizado pelo editor visual.'
): Promise<string> {
  const version = `v${new Date().toISOString().slice(0, 16).replace(/[:T-]/g, '')}`;
  const serialized = serializePayload(payload);

  await setDoc(doc(db, 'site_content', 'published'), {
    payloadJson: serialized,
    version,
    updatedBy: userEmail,
    updatedAt: serverTimestamp(),
  });

  await setDoc(doc(db, 'site_content', 'draft'), {
    payloadJson: serialized,
    version,
    updatedBy: userEmail,
    updatedAt: serverTimestamp(),
  });

  await setDoc(doc(db, 'site_meta', 'current'), {
    version,
    message: publishMessage.trim().slice(0, 200) || 'Novos conteúdos publicados no site.',
    updatedAt: serverTimestamp(),
  });

  return version;
}

export async function resetAllSiteContent(): Promise<void> {
  try {
    await deleteDoc(doc(db, 'site_content', 'draft'));
  } catch {
    // Ignore if absent
  }
  try {
    await deleteDoc(doc(db, 'site_content', 'published'));
  } catch {
    // Ignore if absent
  }
}
