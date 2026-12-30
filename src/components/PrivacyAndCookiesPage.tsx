import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Check,
  Cookie,
  Database,
  FileText,
  Info,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Table2,
  UserCheck,
} from 'lucide-react';
import type { Language } from '../lib/i18n';
import type { RoutePath } from './Header';
import {
  getSavedCookiePreferences,
  saveCookiePreferences,
  type CookiePreferences,
} from '../lib/cookieConsent';

interface PrivacyAndCookiesPageProps {
  mode: 'privacy' | 'cookies';
  lang: Language;
  phone: string;
  email: string;
  onNavigate: (route: RoutePath) => void;
}

const UI_COPY: Record<
  Language,
  {
    privacyTab: string;
    cookiesTab: string;
    updatedLabel: string;
    privacyTitle: string;
    privacyLead: string;
    cookiesTitle: string;
    cookiesLead: string;
    prefsTitle: string;
    prefsDesc: string;
    essentialTitle: string;
    essentialDesc: string;
    alwaysActive: string;
    prefCatTitle: string;
    prefCatDesc: string;
    mediaCatTitle: string;
    mediaCatDesc: string;
    savePrefs: string;
    acceptAll: string;
    savedFeedback: string;
    contactTitle: string;
    bookCta: string;
  }
> = {
  pt: {
    privacyTab: 'Política de Privacidade',
    cookiesTab: 'Política de Cookies',
    updatedLabel: 'Última atualização: dezembro de 2026 • LGPD (Lei nº 13.709/2018)',
    privacyTitle: 'Política de Privacidade e Proteção de Dados',
    privacyLead:
      'Transparência sobre como coletamos, utilizamos, armazenamos e protegemos as informações de pacientes e visitantes do site do Dr. José Roberto Maranhas Brandão.',
    cookiesTitle: 'Política de Cookies e Armazenamento Local',
    cookiesLead:
      'Saiba quais cookies e tecnologias de armazenamento local são utilizados para melhorar sua navegação, acessibilidade e segurança — e gerencie suas preferências a qualquer momento.',
    prefsTitle: 'Gerenciar Preferências de Cookies',
    prefsDesc: 'Escolha quais categorias opcionais você permite neste navegador.',
    essentialTitle: 'Cookies e dados essenciais',
    essentialDesc:
      'Necessários para o funcionamento básico da navegação, envio de formulários de agendamento e segurança da sessão.',
    alwaysActive: 'Sempre ativo',
    prefCatTitle: 'Preferências de interface e acessibilidade',
    prefCatDesc:
      'Salva idioma, tema claro/escuro, contraste, tamanho de fonte, espaçamento e modo do banner (vídeo ou foto).',
    mediaCatTitle: 'Mídia externa incorporada',
    mediaCatDesc:
      'Permite carregar recursos externos como o feed do Instagram (@maranhasjr) e o vídeo institucional hospedado em nuvem.',
    savePrefs: 'Salvar preferências',
    acceptAll: 'Aceitar todos',
    savedFeedback: 'Preferências salvas com sucesso neste navegador.',
    contactTitle: 'Canal do Encarregado / Contato sobre Dados',
    bookCta: 'Ir para agendamento',
  },
  en: {
    privacyTab: 'Privacy Policy',
    cookiesTab: 'Cookies Policy',
    updatedLabel: 'Last updated: December 2026 • LGPD (Law No. 13,709/2018)',
    privacyTitle: 'Privacy Policy & Data Protection',
    privacyLead:
      'Transparency on how we collect, use, store, and protect information from patients and visitors of Dr. José Roberto Maranhas Brandão’s website.',
    cookiesTitle: 'Cookies & Local Storage Policy',
    cookiesLead:
      'Learn which cookies and local storage technologies are used for navigation, accessibility, and security — and manage your preferences anytime.',
    prefsTitle: 'Manage Cookie Preferences',
    prefsDesc: 'Choose which optional categories you allow in this browser.',
    essentialTitle: 'Essential cookies & storage',
    essentialDesc:
      'Required for core navigation, appointment request forms, and session security.',
    alwaysActive: 'Always active',
    prefCatTitle: 'Interface & accessibility preferences',
    prefCatDesc:
      'Remembers language, light/dark theme, contrast, font size, spacing, and banner mode (video or photo).',
    mediaCatTitle: 'External embedded media',
    mediaCatDesc:
      'Allows loading third-party embeds such as the Instagram feed (@maranhasjr) and cloud-hosted hero video.',
    savePrefs: 'Save preferences',
    acceptAll: 'Accept all',
    savedFeedback: 'Preferences saved successfully in this browser.',
    contactTitle: 'Privacy Contact Channel',
    bookCta: 'Go to booking',
  },
  es: {
    privacyTab: 'Política de Privacidad',
    cookiesTab: 'Política de Cookies',
    updatedLabel: 'Última actualización: diciembre de 2026 • LGPD (Ley nº 13.709/2018)',
    privacyTitle: 'Política de Privacidad y Protección de Datos',
    privacyLead:
      'Transparencia sobre cómo recopilamos, utilizamos, almacenamos y protegemos la información de pacientes y visitantes del sitio del Dr. José Roberto Maranhas Brandão.',
    cookiesTitle: 'Política de Cookies y Almacenamiento Local',
    cookiesLead:
      'Conozca qué cookies y tecnologías de almacenamiento local se utilizan para navegación, accesibilidad y seguridad — y gestione sus preferencias cuando lo desee.',
    prefsTitle: 'Gestionar Preferencias de Cookies',
    prefsDesc: 'Elija qué categorías opcionales permite en este navegador.',
    essentialTitle: 'Cookies y datos esenciales',
    essentialDesc:
      'Necesarios para la navegación básica, envío de solicitudes de cita y seguridad de la sesión.',
    alwaysActive: 'Siempre activo',
    prefCatTitle: 'Preferencias de interfaz y accesibilidad',
    prefCatDesc:
      'Guarda idioma, tema claro/oscuro, contraste, tamaño de fuente, espaciado y modo del banner (video o foto).',
    mediaCatTitle: 'Medios externos integrados',
    mediaCatDesc:
      'Permite cargar recursos externos como el feed de Instagram (@maranhasjr) y el video institucional alojado en la nube.',
    savePrefs: 'Guardar preferencias',
    acceptAll: 'Aceptar todos',
    savedFeedback: 'Preferencias guardadas con éxito en este navegador.',
    contactTitle: 'Canal de Contacto sobre Datos',
    bookCta: 'Ir a reservas',
  },
  fr: {
    privacyTab: 'Politique de Confidentialité',
    cookiesTab: 'Politique de Cookies',
    updatedLabel: 'Dernière mise à jour : décembre 2026 • LGPD (Loi n° 13.709/2018)',
    privacyTitle: 'Politique de Confidentialité et Protection des Données',
    privacyLead:
      'Transparence sur la collecte, l’utilisation, le stockage et la protection des informations des patients et visiteurs du site du Dr José Roberto Maranhas Brandão.',
    cookiesTitle: 'Politique de Cookies et Stockage Local',
    cookiesLead:
      'Découvrez quels cookies et technologies de stockage local sont utilisés pour la navigation, l’accessibilité et la sécurité — et gérez vos préférences à tout moment.',
    prefsTitle: 'Gérer les Préférences de Cookies',
    prefsDesc: 'Choisissez les catégories optionnelles autorisées dans ce navigateur.',
    essentialTitle: 'Cookies et données essentiels',
    essentialDesc:
      'Nécessaires à la navigation de base, à l’envoi des demandes de rendez-vous et à la sécurité de session.',
    alwaysActive: 'Toujours actif',
    prefCatTitle: 'Préférences d’interface et d’accessibilité',
    prefCatDesc:
      'Mémorise la langue, le thème clair/sombre, le contraste, la taille de police, l’espacement et le mode de bannière (vidéo ou photo).',
    mediaCatTitle: 'Médias externes intégrés',
    mediaCatDesc:
      'Autorise le chargement de contenus tiers tels que le fil Instagram (@maranhasjr) et la vidéo de présentation.',
    savePrefs: 'Enregistrer les préférences',
    acceptAll: 'Tout accepter',
    savedFeedback: 'Préférences enregistrées avec succès dans ce navigateur.',
    contactTitle: 'Contact Protection des Données',
    bookCta: 'Prendre rendez-vous',
  },
};

export function PrivacyAndCookiesPage({
  mode,
  lang,
  phone,
  email,
  onNavigate,
}: PrivacyAndCookiesPageProps) {
  const c = UI_COPY[lang];
  const [saved, setSaved] = useState<CookiePreferences | null>(() => getSavedCookiePreferences());
  const [prefToggle, setPrefToggle] = useState<boolean>(saved?.preferences ?? true);
  const [mediaToggle, setMediaToggle] = useState<boolean>(saved?.externalMedia ?? true);
  const [feedback, setFeedback] = useState(false);

  useEffect(() => {
    const sync = () => {
      const current = getSavedCookiePreferences();
      setSaved(current);
      if (current) {
        setPrefToggle(current.preferences);
        setMediaToggle(current.externalMedia);
      }
    };
    window.addEventListener('mr-cookie-consent-updated', sync);
    return () => window.removeEventListener('mr-cookie-consent-updated', sync);
  }, []);

  const handleSave = (prefs: { preferences: boolean; externalMedia: boolean }) => {
    const next = saveCookiePreferences(prefs);
    setSaved(next);
    setPrefToggle(next.preferences);
    setMediaToggle(next.externalMedia);
    setFeedback(true);
    window.setTimeout(() => setFeedback(false), 3500);
  };

  return (
    <div className="bg-white dark:bg-[#081520]">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-white via-[#F4F9FC] to-[#E3F0F7] dark:from-[#072638] dark:via-[#0B1E2D] dark:to-[#081520] border-b border-[#0B3954]/10 dark:border-white/10">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8 py-12 md:py-16 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/privacidade')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                mode === 'privacy'
                  ? 'bg-[#087E8B] border-[#087E8B] text-white'
                  : 'bg-white dark:bg-white/5 border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#F4F9FC] dark:hover:bg-white/10'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {c.privacyTab}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/cookies')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                mode === 'cookies'
                  ? 'bg-[#087E8B] border-[#087E8B] text-white'
                  : 'bg-white dark:bg-white/5 border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#F4F9FC] dark:hover:bg-white/10'
              }`}
            >
              <Cookie className="w-4 h-4" />
              {c.cookiesTab}
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B89242] dark:text-[#D4B46A]">
              {c.updatedLabel}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B3954] dark:text-white tracking-tight">
              {mode === 'privacy' ? c.privacyTitle : c.cookiesTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed max-w-2xl">
              {mode === 'privacy' ? c.privacyLead : c.cookiesLead}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1000px] mx-auto px-5 md:px-8 py-12 md:py-16 space-y-10">
        {mode === 'privacy' ? (
          <div className="space-y-8 text-sm leading-relaxed text-[#1F2937]/85 dark:text-[#CBD9E4]">
            <article className="space-y-3 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <FileText className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" />
                1. Controlador dos Dados e Finalidade
              </h2>
              <p>
                Este site é mantido para divulgação institucional, informações sobre Ortopedia e
                Traumatologia e solicitação de agendamentos junto ao{' '}
                <strong className="text-[#0B3954] dark:text-white">
                  Dr. José Roberto Maranhas Brandão (CRM-MG 16833 • RQE 20258)
                </strong>
                , com atendimento no Centro Médico Rio Branco, em Juiz de Fora – MG.
              </p>
              <p>
                Tratamos dados pessoais estritamente em conformidade com a{' '}
                <strong className="text-[#0B3954] dark:text-white">
                  Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)
                </strong>
                , respeitando os princípios de finalidade, adequação, necessidade, transparência e
                segurança.
              </p>
            </article>

            <article className="space-y-3 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <Lock className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" />
                2. Quais Dados Coletamos
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-[#0B3954] dark:text-white">
                    Solicitação de agendamento:
                  </strong>{' '}
                  nome completo, telefone/WhatsApp, e-mail opcional, convênio ou modalidade de
                  atendimento, tipo de consulta e data/horário desejados.
                </li>
                <li>
                  <strong className="text-[#0B3954] dark:text-white">
                    Depoimentos enviados voluntariamente:
                  </strong>{' '}
                  nome exibido (ou iniciais), relato e avaliação. Depoimentos passam por moderação
                  antes de publicação pública.
                </li>
                <li>
                  <strong className="text-[#0B3954] dark:text-white">
                    Mensagens no chat informativo:
                  </strong>{' '}
                  utilizadas apenas durante a sessão para orientar sobre horários, endereço,
                  especialidades e agendamento.{' '}
                  <strong className="text-[#0B3954] dark:text-white">
                    Não envie exames, laudos ou informações médicas sensíveis pelo chat ou formulário
                    público.
                  </strong>
                </li>
                <li>
                  <strong className="text-[#0B3954] dark:text-white">
                    Preferências locais do navegador:
                  </strong>{' '}
                  idioma, tema claro/escuro, contraste, tamanho de fonte, espaçamento, escolha de
                  banner (vídeo ou foto) e consentimento de cookies.
                </li>
              </ul>
            </article>

            <article className="space-y-3 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <Scale className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                3. Base Legal e Compartilhamento
              </h2>
              <p>
                Os dados fornecidos em agendamentos são tratados com base no seu consentimento e em
                procedimentos preliminares relacionados à prestação de serviços de saúde. Não
                vendemos, alugamos ou comercializamos dados pessoais.
              </p>
              <p>
                A infraestrutura técnica do site utiliza serviços em nuvem com criptografia em
                trânsito (HTTPS/TLS) — como Google Firebase (armazenamento seguro de solicitações e
                autenticação administrativa), Google Maps Platform (exibição do mapa interativo de
                localização nas páginas de Contato e Locais) e Cloudinary (entrega otimizada do
                vídeo institucional). Ao acessar links externos (WhatsApp, Instagram, Facebook ou
                Centro Médico Rio Branco), aplicam-se também as políticas dessas respectivas
                plataformas.
              </p>
            </article>

            <article className="space-y-3 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <Database className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                4. Retenção e Segurança das Informações
              </h2>
              <p>
                As solicitações de agendamento permanecem restritas ao acesso administrativo
                autenticado e são mantidas apenas pelo tempo necessário para retorno ao paciente,
                confirmação da consulta e cumprimento de obrigações legais e regulatórias. Adotamos
                controle de acesso baseado em verificação de e-mail, regras de segurança no banco de
                dados e proteção contra uso indevido.
              </p>
            </article>

            <article className="space-y-3 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <UserCheck className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                5. Seus Direitos como Titular (Art. 18 da LGPD)
              </h2>
              <p>Você pode solicitar, a qualquer momento e gratuitamente:</p>
              <ul className="grid sm:grid-cols-2 gap-2.5 pt-1">
                {[
                  'Confirmação da existência de tratamento',
                  'Acesso aos dados pessoais registrados',
                  'Correção de dados incompletos ou desatualizados',
                  'Anonimização, bloqueio ou eliminação de dados',
                  'Revogação do consentimento concedido',
                  'Informações sobre eventual compartilhamento',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 p-3 rounded-xl bg-[#F4F9FC] dark:bg-white/5 border border-[#0B3954]/10 dark:border-white/10"
                  >
                    <Check className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-[#0B3954] dark:text-white">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="space-y-3">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <Info className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                6. Atualizações e Aviso Médico
              </h2>
              <p>
                Esta Política pode ser atualizada para refletir melhorias no site ou exigências
                legais. O conteúdo informativo desta página não substitui consulta médica
                presencial, diagnóstico ou tratamento individualizado. Em situações de urgência ou
                emergência ortopédica, procure imediatamente um pronto atendimento.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/cookies')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline pt-1 cursor-pointer"
              >
                Consultar também nossa Política de Cookies
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          </div>
        ) : (
          <div className="space-y-10 text-sm leading-relaxed text-[#1F2937]/85 dark:text-[#CBD9E4]">
            {/* Interactive Preferences Card */}
            <div className="rounded-2xl border border-[#0B3954]/12 dark:border-white/15 bg-[#F4F9FC] dark:bg-[#0B1E2D] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                    <SlidersHorizontal className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
                    {c.prefsTitle}
                  </h2>
                  <p className="text-xs text-[#1F2937]/70 dark:text-[#BFD7EA]">{c.prefsDesc}</p>
                </div>
                {saved && (
                  <span className="text-[11px] font-medium text-[#087E8B] dark:text-[#D4B46A]">
                    Atualizado em {new Date(saved.updatedAt).toLocaleDateString('pt-BR')}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-[#0B3954]/10 dark:border-white/10">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
                      {c.essentialTitle}
                    </p>
                    <p className="text-xs text-[#1F2937]/70 dark:text-[#CBD9E4]">
                      {c.essentialDesc}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#087E8B]/12 text-[#087E8B] dark:text-[#D4B46A]">
                    {c.alwaysActive}
                  </span>
                </div>

                <label className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-[#0B3954]/10 dark:border-white/10 cursor-pointer">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
                      {c.prefCatTitle}
                    </p>
                    <p className="text-xs text-[#1F2937]/70 dark:text-[#CBD9E4]">
                      {c.prefCatDesc}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefToggle}
                    onChange={(e) => setPrefToggle(e.target.checked)}
                    className="w-4 h-4 mt-1 accent-[#087E8B] shrink-0"
                  />
                </label>

                <label className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-[#0B3954]/10 dark:border-white/10 cursor-pointer">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
                      {c.mediaCatTitle}
                    </p>
                    <p className="text-xs text-[#1F2937]/70 dark:text-[#CBD9E4]">
                      {c.mediaCatDesc}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={mediaToggle}
                    onChange={(e) => setMediaToggle(e.target.checked)}
                    className="w-4 h-4 mt-1 accent-[#087E8B] shrink-0"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleSave({ preferences: prefToggle, externalMedia: mediaToggle })
                  }
                  className="px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {c.savePrefs}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave({ preferences: true, externalMedia: true })}
                  className="px-5 py-2.5 rounded-lg bg-white dark:bg-white/10 hover:bg-[#E8F2F8] dark:hover:bg-white/15 border border-[#0B3954]/15 dark:border-white/20 text-[#0B3954] dark:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {c.acceptAll}
                </button>
                {feedback && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A]">
                    <Check className="w-4 h-4" />
                    {c.savedFeedback}
                  </span>
                )}
              </div>
            </div>

            <article className="space-y-3 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <Cookie className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                O que são cookies e armazenamento local?
              </h2>
              <p>
                Cookies e chaves de armazenamento local (<code>localStorage</code>) são pequenos
                registros salvos diretamente no seu navegador para lembrar escolhas úteis, manter a
                segurança do site e oferecer recursos de acessibilidade sem exigir que você
                reconfigure tudo a cada visita.
              </p>
            </article>

            <article className="space-y-4 pb-8 border-b border-[#0B3954]/10 dark:border-white/10">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0B3954] dark:text-white">
                <Table2 className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                Registros utilizados neste site
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[#0B3954]/10 dark:border-white/10">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#F4F9FC] dark:bg-white/5 text-[#0B3954] dark:text-white border-b border-[#0B3954]/10 dark:border-white/10">
                      <th className="py-3 px-4 font-semibold">Identificador</th>
                      <th className="py-3 px-4 font-semibold">Categoria</th>
                      <th className="py-3 px-4 font-semibold">Finalidade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B3954]/8 dark:divide-white/10">
                    <tr>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#0B3954] dark:text-[#BFD7EA]">
                        mr_cookie_consent_v1
                      </td>
                      <td className="py-3 px-4">Essencial</td>
                      <td className="py-3 px-4">Registra suas escolhas de privacidade e cookies.</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#0B3954] dark:text-[#BFD7EA]">
                        mr_theme_v2, mr_lang
                      </td>
                      <td className="py-3 px-4">Preferências</td>
                      <td className="py-3 px-4">Mantém o tema (claro/escuro) e idioma selecionados.</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#0B3954] dark:text-[#BFD7EA]">
                        mr_contrast, mr_font, mr_spacing
                      </td>
                      <td className="py-3 px-4">Preferências</td>
                      <td className="py-3 px-4">
                        Salva opções de acessibilidade visual escolhidas no painel lateral.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#0B3954] dark:text-[#BFD7EA]">
                        mr_hero_media_mode
                      </td>
                      <td className="py-3 px-4">Preferências</td>
                      <td className="py-3 px-4">
                        Lembra se você prefere ver o vídeo ou a foto estática no banner inicial.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#0B3954] dark:text-[#BFD7EA]">
                        Instagram / Cloudinary
                      </td>
                      <td className="py-3 px-4">Mídia externa</td>
                      <td className="py-3 px-4">
                        Exibição do feed social e reprodução do vídeo institucional sem anúncios.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#1F2937]/70 dark:text-[#CBD9E4]">
                Este site <strong>não</strong> utiliza cookies de publicidade ou rastreamento para
                revenda de perfil a anunciantes. Você também pode limpar ou bloquear cookies a
                qualquer momento nas configurações do seu navegador.
              </p>
            </article>
          </div>
        )}

        {/* Privacy Contact Card */}
        <div className="rounded-2xl border border-[#0B3954]/12 dark:border-white/15 bg-gradient-to-br from-[#0B3954] to-[#085161] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold">{c.contactTitle}</h2>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5 text-xs text-[#E3F0F7]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#D4B46A]" />
                {email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#D4B46A]" />
                {phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D4B46A]" />
                Av. Barão do Rio Branco, 1034 — Centro, Juiz de Fora, MG
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/agendamento')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-[#0B3954] hover:bg-[#F4F9FC] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {c.bookCta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
