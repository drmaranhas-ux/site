import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  HelpCircle,
  Info,
  MessageCircleQuestion,
} from 'lucide-react';
import type { Language } from '../lib/i18n';
import type { RoutePath } from './Header';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCopy {
  kicker: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaBook: string;
  ctaWhatsapp: string;
  items: FaqItem[];
}

const FAQ_COPY: Record<Language, FaqCopy> = {
  pt: {
    kicker: 'Perguntas Frequentes',
    title: 'Dúvidas comuns sobre Ortopedia e Traumatologia',
    subtitle:
      'Respostas claras e educativas para ajudar você a se preparar para a consulta. Estas orientações não substituem a avaliação médica presencial.',
    ctaText: 'Ainda tem alguma dúvida sobre sintomas, exames ou horários?',
    ctaBook: 'Agendar consulta',
    ctaWhatsapp: 'Falar pelo WhatsApp',
    items: [
      {
        q: 'Quando devo procurar um ortopedista e traumatologista?',
        a: 'Sempre que houver dores persistentes nas articulações, coluna ou músculos, limitação de movimento, inchaço, estalos dolorosos, fraqueza ou após quedas, entorses e lesões esportivas. A avaliação precoce evita a piora do quadro e permite tratamentos mais simples e eficazes.',
      },
      {
        q: 'Como funciona a avaliação especializada do joelho?',
        a: 'Na consulta são avaliados o histórico da dor ou da lesão, o nível de atividade física e exames clínicos específicos de estabilidade, meniscos e cartilagem. Quando necessário, são solicitados exames de imagem — como radiografia ou ressonância magnética — para definir a conduta mais segura.',
      },
      {
        q: 'O que é videoartroscopia e quando pode ser indicada?',
        a: 'A videoartroscopia é uma técnica cirúrgica minimamente invasiva realizada por pequenas incisões com o auxílio de uma microcâmera. Permite visualizar e tratar lesões internas das articulações (como meniscos e ligamentos do joelho) com menor agressão tecidual e recuperação orientada.',
      },
      {
        q: 'Toda dor no joelho, ombro ou coluna precisa de cirurgia?',
        a: 'Não. Grande parte das queixas ortopédicas responde muito bem ao tratamento conservador, que pode envolver reabilitação fisioterápica, fortalecimento muscular, ajuste de carga nas atividades e uso criterioso de medicações. A cirurgia só é considerada quando há indicação clínica precisa.',
      },
      {
        q: 'O que fazer logo após uma entorse ou lesão esportiva?',
        a: 'Interrompa a atividade física, mantenha o membro em repouso relativo, aplique compressa fria protegida por pano por 15 a 20 minutos e evite apoiar peso se houver dor intensa. Em caso de deformidade, incapacidade de andar ou inchaço acentuado, procure atendimento de urgência ou avaliação médica imediata.',
      },
      {
        q: 'Quais documentos e exames devo levar na primeira consulta?',
        a: 'Leve documento com foto, carteirinha do convênio (se aplicável), lista de medicações em uso e quaisquer exames anteriores relacionados ao problema — como radiografias, ultrassonografias, tomografias ou ressonâncias magnéticas (laudo e imagens).',
      },
      {
        q: 'Como agendar consulta no Centro Médico Rio Branco e quando procurar o Hospital Unimed?',
        a: 'As consultas eletivas acontecem no Centro Médico Rio Branco (seg. 16h–18h; ter. e qui. 8h30–12h; qua. e sex. 10h–12h) e podem ser solicitadas online aqui no site ou pelo WhatsApp (32) 3228-9999. O Hospital Unimed atende em regime de plantão para urgências ortopédicas e traumatológicas.',
      },
    ],
  },
  en: {
    kicker: 'Frequently Asked Questions',
    title: 'Common questions about Orthopedics & Traumatology',
    subtitle:
      'Clear educational answers to help you prepare for your visit. This information does not replace an in-person medical evaluation.',
    ctaText: 'Still have questions about symptoms, exams, or hours?',
    ctaBook: 'Book appointment',
    ctaWhatsapp: 'Chat on WhatsApp',
    items: [
      {
        q: 'When should I see an orthopedist and traumatologist?',
        a: 'Whenever you experience persistent joint, spine, or muscle pain, limited mobility, swelling, painful clicking, weakness, or after falls, sprains, and sports injuries. Early assessment supports safer and more effective treatment.',
      },
      {
        q: 'How does a specialized knee evaluation work?',
        a: 'The visit combines your injury history, activity level, and focused physical tests for ligaments, meniscus, and cartilage. Imaging such as X-rays or MRI is ordered when needed to confirm the diagnosis.',
      },
      {
        q: 'What is videoarthroscopy and when is it indicated?',
        a: 'Videoarthroscopy is a minimally invasive surgical technique using tiny incisions and a miniature camera to examine and treat internal joint conditions (such as meniscus or ligament tears) with reduced tissue trauma.',
      },
      {
        q: 'Does every joint or spine pain require surgery?',
        a: 'No. Most orthopedic conditions respond well to conservative care including targeted physiotherapy, strengthening, load management, and careful medication use. Surgery is recommended only when clearly indicated.',
      },
      {
        q: 'What should I do right after a sprain or sports injury?',
        a: 'Stop the activity, rest the limb, apply a wrapped cold pack for 15–20 minutes, and avoid bearing weight if pain is severe. Seek urgent care immediately if there is deformity, inability to walk, or rapid swelling.',
      },
      {
        q: 'What should I bring to my first appointment?',
        a: 'Bring a photo ID, insurance card (if applicable), current medication list, and any previous imaging related to your complaint (X-rays, ultrasound, CT, or MRI reports and images).',
      },
      {
        q: 'How do I book at Centro Médico Rio Branco vs. Hospital Unimed?',
        a: 'Elective appointments are held at Centro Médico Rio Branco (Mon 4–6 PM; Tue/Thu 8:30 AM–12 PM; Wed/Fri 10 AM–12 PM) and can be scheduled online or via WhatsApp +55 (32) 3228-9999. Hospital Unimed is for on-call emergency care.',
      },
    ],
  },
  es: {
    kicker: 'Preguntas Frecuentes',
    title: 'Dudas comunes sobre Ortopedia y Traumatología',
    subtitle:
      'Respuestas claras para preparar su consulta. Estas orientaciones no sustituyen la evaluación médica presencial.',
    ctaText: '¿Tiene alguna duda sobre síntomas, estudios u horarios?',
    ctaBook: 'Agendar consulta',
    ctaWhatsapp: 'Hablar por WhatsApp',
    items: [
      {
        q: '¿Cuándo debo acudir a un ortopedista y traumatólogo?',
        a: 'Ante dolor persistente en articulaciones, columna o músculos, limitación de movimiento, hinchazón, debilidad o tras caídas, esguinces y lesiones deportivas.',
      },
      {
        q: '¿Cómo funciona la evaluación especializada de rodilla?',
        a: 'Se revisa la historia clínica, nivel de actividad y pruebas físicas específicas de estabilidad, meniscos y cartílago, solicitando radiografía o resonancia cuando es necesario.',
      },
      {
        q: '¿Qué es la videoartroscopia?',
        a: 'Es una técnica mínimamente invasiva realizada por pequeñas incisiones con una microcámara para tratar lesiones articulares como meniscos y ligamentos.',
      },
      {
        q: '¿Todo dolor articular o de columna requiere cirugía?',
        a: 'No. Gran parte de los casos mejora con tratamiento conservador: fisioterapia, fortalecimiento y ajuste de cargas.',
      },
      {
        q: '¿Qué hacer tras un esguince o lesión deportiva?',
        a: 'Detenga la actividad, mantenga reposo relativo, aplique frío protegido durante 15–20 minutos y evite apoyar si hay dolor intenso. Acuda a urgencias si hay deformidad o incapacidad para caminar.',
      },
      {
        q: '¿Qué llevar a la primera consulta?',
        a: 'Documento con foto, credencial de seguro médico, lista de medicamentos y estudios previos (radiografías, ecografías o resonancias).',
      },
      {
        q: '¿Cómo agendar en el Centro Médico Rio Branco y qué atiende el Hospital Unimed?',
        a: 'Consultas programadas en el Centro Médico Rio Branco (online o WhatsApp (32) 3228-9999). El Hospital Unimed cubre guardias y urgencias ortopédicas.',
      },
    ],
  },
  fr: {
    kicker: 'Questions Fréquentes',
    title: 'Questions courantes en Orthopédie et Traumatologie',
    subtitle:
      'Des réponses claires pour préparer votre consultation. Ces informations ne remplacent pas un avis médical en personne.',
    ctaText: 'Une question sur vos symptômes, examens ou horaires ?',
    ctaBook: 'Prendre rendez-vous',
    ctaWhatsapp: 'Contacter sur WhatsApp',
    items: [
      {
        q: 'Quand consulter un orthopédiste et traumatologue ?',
        a: 'En cas de douleur persistante articulaire, dorsale ou musculaire, de limitation de mouvement, de gonflement ou après une chute, entorse ou blessure sportive.',
      },
      {
        q: 'Comment se déroule l’évaluation du genou ?',
        a: 'La consultation inclut l’historique de la douleur, l’examen clinique des ligaments et ménisques, et des examens d’imagerie (radio ou IRM) si nécessaire.',
      },
      {
        q: 'Qu’est-ce que la vidéo-arthroscopie ?',
        a: 'Une technique chirurgicale mini-invasive utilisant de petites incisions et une micro-caméra pour traiter les lésions articulaires (ménisques, ligaments).',
      },
      {
        q: 'Toute douleur articulaire nécessite-t-elle une chirurgie ?',
        a: 'Non. La majorité des troubles répondent très bien au traitement conservateur : kinésithérapie, renforcement musculaire et adaptation des activités.',
      },
      {
        q: 'Que faire juste après une entorse ou blessure sportive ?',
        a: 'Arrêtez l’activité, reposez le membre, appliquez du froid protégé 15 à 20 minutes et consultez en urgence en cas de déformation ou d’impossibilité de marcher.',
      },
      {
        q: 'Quels documents apporter à la première consultation ?',
        a: 'Pièce d’identité, carte d’assurance, liste des traitements en cours et anciens examens d’imagerie (comptes rendus et clichés).',
      },
      {
        q: 'Comment prendre rendez-vous au Centro Médico Rio Branco ?',
        a: 'En ligne sur ce site ou via WhatsApp (32) 3228-9999. L’Hôpital Unimed assure les gardes et urgences orthopédiques.',
      },
    ],
  },
};

export function FaqSection({
  lang,
  whatsappUrl,
  onNavigate,
}: {
  lang: Language;
  whatsappUrl: string;
  onNavigate: (route: RoutePath) => void;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const copy = FAQ_COPY[lang] ?? FAQ_COPY.pt;

  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="faq-heading"
      className="py-16 md:py-20 bg-[#F4F9FC] dark:bg-[#0B1E2D] border-t border-[#0B3954]/8 dark:border-white/10"
    >
      <div className="max-w-[960px] mx-auto px-5 md:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A]">
            <span className="w-5 h-px bg-[#B89242]" aria-hidden="true" />
            <HelpCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {copy.kicker}
            <span className="w-5 h-px bg-[#B89242]" aria-hidden="true" />
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl md:text-4xl font-semibold text-[#0B3954] dark:text-white leading-tight text-balance"
          >
            {copy.title}
          </h2>
          <p className="text-sm text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {copy.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;

            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-white dark:bg-[#0F2333] transition-colors ${
                  isOpen
                    ? 'border-[#087E8B]/45 dark:border-[#D4B46A]/45 shadow-sm'
                    : 'border-[#0B3954]/10 dark:border-white/10 hover:border-[#087E8B]/30'
                }`}
              >
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span className="inline-flex items-start gap-3 text-sm sm:text-base font-semibold text-[#0B3954] dark:text-white leading-snug">
                    <HelpCircle
                      className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-0.5"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <span>{item.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-5 sm:px-6 pb-5 pt-2.5 text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed border-t border-[#0B3954]/6 dark:border-white/5 flex items-start gap-3"
                  >
                    <Info
                      className="w-4 h-4 text-[#087E8B]/80 dark:text-[#D4B46A]/80 shrink-0 mt-1"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <span>{item.a}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="inline-flex items-start gap-2.5 text-sm font-medium text-[#0B3954] dark:text-white">
            <MessageCircleQuestion
              className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-0.5"
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <span>{copy.ctaText}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/agendamento')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              {copy.ctaBook}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-semibold transition-colors"
            >
              <i className="bi bi-whatsapp text-sm leading-none" aria-hidden="true" />
              {copy.ctaWhatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
