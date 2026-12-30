import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
  ExternalLink,
  GraduationCap,
  History,
  MapPin,
  Quote,
  ShieldCheck,
  Stethoscope,
  Trophy,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import type { Language, Translations } from '../lib/i18n';
import { CMRB_SITE_URL } from '../lib/schedule';
import type { RoutePath } from './Header';
import { ClinicGoogleMap } from './ClinicGoogleMap';

const DOCTOR_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-28_at_18.04.36_32c4db0c.jpeg';
const TUPI_ARTICLE_URL =
  'https://carlosferreirajf.blogspot.com/2018/02/dr-maranhas-uma-vida-profissional.html';

interface GalleryPhoto {
  src: string;
  position: string;
  caption: Record<Language, string>;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_18.04.36_32c4db0c.jpeg',
    position: 'object-[50%_20%]',
    caption: {
      pt: 'Dr. José Roberto Maranhas Brandão — Ortopedia e Traumatologia',
      en: 'Dr. José Roberto Maranhas Brandão — Orthopedics & Traumatology',
      es: 'Dr. José Roberto Maranhas Brandão — Ortopedia y Traumatología',
      fr: 'Dr José Roberto Maranhas Brandão — Orthopédie et Traumatologie',
    },
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_23.06.30_62155214.jpeg',
    position: 'object-[50%_18%]',
    caption: {
      pt: 'Atendimento no consultório com modelos anatômicos ortopédicos',
      en: 'In-office consultation with orthopedic anatomical models',
      es: 'Atención en consultorio con modelos anatómicos ortopédicos',
      fr: 'Consultation au cabinet avec des modèles anatomiques orthopédiques',
    },
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_23.06.26__2__85dbefab.jpeg',
    position: 'object-[45%_18%]',
    caption: {
      pt: 'Explicação clara sobre lesões e cirurgia do joelho',
      en: 'Clear guidance on knee injuries and surgery',
      es: 'Explicación clara sobre lesiones y cirugía de rodilla',
      fr: 'Explication claire sur les lésions et la chirurgie du genou',
    },
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_23.06.27__1__82621e4e.jpeg',
    position: 'object-[50%_18%]',
    caption: {
      pt: 'Avaliação detalhada da articulação do joelho em consulta',
      en: 'Detailed knee joint assessment during consultation',
      es: 'Evaluación detallada de la articulación de la rodilla',
      fr: 'Évaluation détaillée de l’articulation du genou',
    },
  },
];

const GALLERY_HEADING: Record<Language, { title: string; subtitle: string }> = {
  pt: {
    title: 'Galeria e acervo profissional',
    subtitle: 'Registros do consultório e do atendimento especializado em Ortopedia e Traumatologia. Clique em uma foto para ampliar.',
  },
  en: {
    title: 'Professional photo gallery',
    subtitle: 'Photos from the clinic and orthopedic practice. Click any photo to enlarge.',
  },
  es: {
    title: 'Galería profesional',
    subtitle: 'Imágenes del consultorio y atención ortopédica. Haga clic en una foto para ampliar.',
  },
  fr: {
    title: 'Galerie professionnelle',
    subtitle: 'Photos du cabinet et de la pratique orthopédique. Cliquez sur une photo pour l’agrandir.',
  },
};

const TUPI_LINK_LABEL: Record<Language, string> = {
  pt: 'Ler matéria sobre a trajetória no Tupi',
  en: 'Read article about his time at Tupi',
  es: 'Leer artículo sobre su etapa en Tupi',
  fr: 'Lire l’article sur son parcours au Tupi',
};

interface AboutContent {
  kicker: string;
  quote: string;
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  whoTitle: string;
  whoSubtitle: string;
  bioP1: string;
  bioP2: string;
  idTitle: string;
  idLine1: string;
  idLine2: string;
  eduTitle: string;
  eduBody: string;
  areaTitle: string;
  areaBody: string;
  driveCta: string;
  expKicker: string;
  expTitle: string;
  expSubtitle: string;
  tupiTitle: string;
  tupiLead: string;
  tupiBullets: string[];
  communityTitle: string;
  communityBody: string;
  teachingTitle: string;
  teachingBody: string;
  awardTitle: string;
  awardBody: string;
  timelineTitle: string;
  timelineSubtitle: string;
  timeline: Array<{ year: string; text: string }>;
  locTitle: string;
  locSubtitle: string;
  locRefTitle: string;
  locRefBody: string;
  tourBtn: string;
  expBtn: string;
  locBtn: string;
}

const ABOUT_CONTENT: Record<Language, AboutContent> = {
  pt: {
    kicker: 'Perfil Profissional',
    quote: '“Mais de quatro décadas dedicadas à medicina, ao cuidado e ao movimento.”',
    metric1Value: '44 anos',
    metric1Label: 'desde a graduação em Medicina (UFJF, 1982)',
    metric2Value: '32 anos',
    metric2Label: 'de trajetória no Tupi Football Club (1985–2018)',
    whoTitle: 'Dr. José Roberto Maranhas Brandão',
    whoSubtitle: 'Ortopedia e Traumatologia · Cirurgia do Joelho · CRM-MG 16833',
    bioP1:
      'Formado em Medicina pela Universidade Federal de Juiz de Fora (UFJF) em 1982, o Dr. José Roberto Maranhas Brandão construiu uma trajetória de mais de quatro décadas na medicina, com atuação dedicada em Ortopedia e Traumatologia, cirurgia do joelho, videoartroscopia e medicina esportiva.',
    bioP2:
      'Sua história também é marcada pela liderança médica e institucional em Juiz de Fora: durante 32 anos integrou o Tupi Football Club, presidiu a Sociedade de Medicina e Cirurgia de Juiz de Fora (1992–1993), integrou a preceptoria da residência médica do HU-UFJF e, em 2023, foi reconhecido entre os Médicos Mineiros em Destaque pela AMMG.',
    idTitle: 'Identificação profissional',
    idLine1: 'CRM-MG 16833 · RQE 20258',
    idLine2:
      'Ortopedia e Traumatologia, com atuação em cirurgia do joelho (cadastro do Centro Médico Rio Branco).',
    eduTitle: 'Formação acadêmica',
    eduBody:
      'Graduado em Medicina pela Universidade Federal de Juiz de Fora (UFJF) em 1982. Formação complementar no Rio de Janeiro (1983–1985) com passagem pelo INTO e pós-graduação em Fisiatria pela PUC-RJ.',
    areaTitle: 'Áreas de atuação',
    areaBody:
      'Cirurgia do joelho, videoartroscopia, medicina esportiva e acompanhamento ortopédico e traumatológico focado em mobilidade, segurança e cuidado humano.',
    driveCta: 'Galeria e acervo profissional',
    expKicker: 'Medicina, futebol e liderança',
    expTitle: '+40 Anos de Experiência',
    expSubtitle: 'Experiências clínicas, esportivas e institucionais que marcam mais de quatro décadas de carreira.',
    tupiTitle: '32 anos no Tupi Football Club',
    tupiLead:
      'Ingressou em 1985 como médico do clube e, ao longo das décadas, assumiu funções de direção, vice-presidência e liderança do departamento médico até janeiro de 2018.',
    tupiBullets: [
      'Médico e responsável pelo departamento médico.',
      'Vice-presidente geral e vice-presidente de futebol.',
      'Participação em campanhas históricas: Taça Minas Gerais (2008), título da Série D (2011) e acessos em 2013 e 2015.',
    ],
    communityTitle: 'Participação na comunidade médica',
    communityBody:
      'Presidiu a Sociedade de Medicina e Cirurgia de Juiz de Fora entre 1992 e 1993, com atuação reconhecida também na liderança do Departamento de Ortopedia e Traumatologia e no serviço público.',
    teachingTitle: 'Formação de médicos',
    teachingBody:
      'Integrou o corpo clínico e o grupo de preceptores da residência médica em Ortopedia e Traumatologia do Hospital Universitário da UFJF (HU-UFJF), contribuindo para a formação de novas gerações.',
    awardTitle: 'Reconhecimento institucional',
    awardBody:
      'Em 2023, foi homenageado entre os Médicos Mineiros em Destaque pela Associação Médica de Minas Gerais (AMMG), representando Juiz de Fora. Atua também na Associação Médica de Juiz de Fora.',
    timelineTitle: 'Linha do tempo',
    timelineSubtitle: 'Principais marcos de uma trajetória dedicada à medicina e ao esporte',
    timeline: [
      { year: '1976', text: 'Início dos estudos de Medicina.' },
      { year: '1982', text: 'Graduação em Medicina pela UFJF.' },
      { year: '1983–1985', text: 'Formação complementar no Rio de Janeiro.' },
      { year: '1985', text: 'Início da atuação no Tupi Football Club como médico.' },
      { year: '1992–1993', text: 'Presidência da Sociedade de Medicina e Cirurgia de Juiz de Fora.' },
      { year: '2008', text: 'Conquista da Taça Minas Gerais com o Tupi.' },
      { year: '2011', text: 'Título do Campeonato Brasileiro da Série D com o Tupi.' },
      { year: '2014', text: 'Atuação na equipe de residência médica em Ortopedia do HU-UFJF.' },
      { year: '2018', text: 'Encerramento do ciclo de 32 anos no Tupi Football Club.' },
      { year: '2023', text: 'Homenagem entre os Médicos Mineiros em Destaque pela AMMG.' },
      { year: '2026', text: '44 anos de formação em Medicina e nova identidade visual.' },
    ],
    locTitle: 'Onde Atuo',
    locSubtitle: 'Consultório particular no Centro Médico Rio Branco e plantões no Hospital Unimed em Juiz de Fora.',
    locRefTitle: 'Histórico institucional em Juiz de Fora',
    locRefBody:
      'Ao longo da carreira, o Dr. José Roberto Maranhas Brandão também teve registros institucionais ligados ao HU-UFJF (residência médica em Ortopedia), ao Hospital Monte Sinai e à rede de saúde de Juiz de Fora. Confirme horários e convênios vigentes diretamente com o consultório.',
    tourBtn: 'Tour em Vídeo',
    expBtn: '+40 Anos de Experiência',
    locBtn: 'Onde Atuo',
  },
  en: {
    kicker: 'Professional Profile',
    quote: '“Over four decades dedicated to medicine, care, and movement.”',
    metric1Value: '44 years',
    metric1Label: 'since graduating in Medicine (UFJF, 1982)',
    metric2Value: '32 years',
    metric2Label: 'serving Tupi Football Club (1985–2018)',
    whoTitle: 'Dr. José Roberto Maranhas Brandão',
    whoSubtitle: 'Orthopedics & Traumatology · Knee Surgery · CRM-MG 16833',
    bioP1:
      'Graduated in Medicine from the Federal University of Juiz de Fora (UFJF) in 1982, Dr. José Roberto Maranhas Brandão has built more than four decades of experience in Orthopedics & Traumatology, knee surgery, videoarthroscopy, and sports medicine.',
    bioP2:
      'His career also reflects leadership in sports and medical associations: 32 years with Tupi Football Club, President of the Medical and Surgical Society of Juiz de Fora (1992–1993), residency faculty at HU-UFJF, and honored among Minas Gerais Distinguished Physicians by AMMG in 2023.',
    idTitle: 'Professional credentials',
    idLine1: 'CRM-MG 16833 · RQE 20258',
    idLine2: 'Orthopedics and Traumatology, focused on knee surgery at Centro Médico Rio Branco.',
    eduTitle: 'Academic background',
    eduBody:
      'M.D., Federal University of Juiz de Fora (UFJF), 1982. Further training in Rio de Janeiro (1983–1985) including INTO and Physiatry studies at PUC-RJ.',
    areaTitle: 'Areas of practice',
    areaBody:
      'Knee surgery, videoarthroscopy, sports medicine, and patient-centered orthopedic and trauma care.',
    driveCta: 'Professional gallery',
    expKicker: 'Medicine, football & leadership',
    expTitle: '+40 Years of Experience',
    expSubtitle: 'Clinical, sports, and institutional milestones spanning more than four decades.',
    tupiTitle: '32 years at Tupi Football Club',
    tupiLead:
      'Joined in 1985 as club physician, later serving as head of the medical department and vice-president until January 2018.',
    tupiBullets: [
      'Physician and head of the medical department.',
      'General vice-president and vice-president of football.',
      'Key campaigns: Taça Minas Gerais (2008), Série D title (2011), and promotions in 2013 and 2015.',
    ],
    communityTitle: 'Medical leadership',
    communityBody:
      'Served as President of the Medical and Surgical Society of Juiz de Fora (1992–1993) and led orthopedic care initiatives in the region.',
    teachingTitle: 'Medical education',
    teachingBody:
      'Member of the clinical staff and preceptor team for the Orthopedics & Traumatology residency program at HU-UFJF.',
    awardTitle: 'Institutional recognition',
    awardBody:
      'Honored in 2023 among Minas Gerais Distinguished Physicians by AMMG representing Juiz de Fora.',
    timelineTitle: 'Timeline',
    timelineSubtitle: 'Key milestones in a career dedicated to medicine and sport',
    timeline: [
      { year: '1976', text: 'Started medical studies.' },
      { year: '1982', text: 'Graduated in Medicine from UFJF.' },
      { year: '1983–1985', text: 'Further training in Rio de Janeiro.' },
      { year: '1985', text: 'Joined Tupi Football Club as team physician.' },
      { year: '1992–1993', text: 'President of the Medical and Surgical Society of Juiz de Fora.' },
      { year: '2008', text: 'Taça Minas Gerais champion with Tupi.' },
      { year: '2011', text: 'Brazilian Série D champion with Tupi.' },
      { year: '2014', text: 'Orthopedics residency preceptor team at HU-UFJF.' },
      { year: '2018', text: 'Concluded 32-year tenure at Tupi Football Club.' },
      { year: '2023', text: 'Honored among Minas Gerais Distinguished Physicians (AMMG).' },
      { year: '2026', text: '44 years since graduation and new visual identity.' },
    ],
    locTitle: 'Where I Practice',
    locSubtitle: 'Private practice at Centro Médico Rio Branco and on-call shifts at Hospital Unimed.',
    locRefTitle: 'Institutional history in Juiz de Fora',
    locRefBody:
      'Throughout his career, Dr. Maranhas has also been associated with HU-UFJF (Orthopedics residency), Hospital Monte Sinai, and public healthcare in Juiz de Fora. Please confirm current schedules and insurance plans directly with the office.',
    tourBtn: 'Video Tour',
    expBtn: '+40 Years of Experience',
    locBtn: 'Where I Practice',
  },
  es: {
    kicker: 'Perfil Profesional',
    quote: '“Más de cuatro décadas dedicadas a la medicina, al cuidado y al movimiento.”',
    metric1Value: '44 años',
    metric1Label: 'desde la graduación en Medicina (UFJF, 1982)',
    metric2Value: '32 años',
    metric2Label: 'de trayectoria en el Tupi Football Club (1985–2018)',
    whoTitle: 'Dr. José Roberto Maranhas Brandão',
    whoSubtitle: 'Ortopedia y Traumatología · Cirugía de Rodilla · CRM-MG 16833',
    bioP1:
      'Graduado en Medicina por la Universidad Federal de Juiz de Fora (UFJF) en 1982, el Dr. José Roberto Maranhas Brandão suma más de cuatro décadas de actuación en Ortopedia y Traumatología, cirugía de rodilla, videoartroscopia y medicina deportiva.',
    bioP2:
      'Durante 32 años integró el Tupi Football Club, presidió la Sociedad de Medicina y Cirugía de Juiz de Fora (1992–1993), fue preceptor de la residencia en el HU-UFJF y en 2023 fue homenajeado entre los Médicos Mineiros Destacados por la AMMG.',
    idTitle: 'Identificación profesional',
    idLine1: 'CRM-MG 16833 · RQE 20258',
    idLine2: 'Ortopedia y Traumatología, cirugía de rodilla en el Centro Médico Rio Branco.',
    eduTitle: 'Formación académica',
    eduBody:
      'Médico por la UFJF (1982). Formación complementaria en Río de Janeiro (1983–1985) en el INTO y posgrado en Fisiatría por la PUC-RJ.',
    areaTitle: 'Áreas de actuación',
    areaBody: 'Cirugía de rodilla, videoartroscopia, medicina deportiva y cuidado traumatológico.',
    driveCta: 'Galería profesional',
    expKicker: 'Medicina, fútbol y liderazgo',
    expTitle: '+40 Años de Experiencia',
    expSubtitle: 'Hitos clínicos, deportivos e institucionales a lo largo de más de cuatro décadas.',
    tupiTitle: '32 años en el Tupi Football Club',
    tupiLead:
      'Ingresó en 1985 como médico del club y lideró el departamento médico y vicepresidencias hasta enero de 2018.',
    tupiBullets: [
      'Médico y responsable del departamento médico.',
      'Vicepresidente general y vicepresidente de fútbol.',
      'Taça Minas Gerais (2008), título de la Série D (2011) y ascensos en 2013 y 2015.',
    ],
    communityTitle: 'Comunidad médica',
    communityBody:
      'Presidió la Sociedad de Medicina y Cirugía de Juiz de Fora entre 1992 y 1993.',
    teachingTitle: 'Formación médica',
    teachingBody:
      'Integró el cuerpo clínico y preceptoría de la residencia en Ortopedia del HU-UFJF.',
    awardTitle: 'Reconocimiento institucional',
    awardBody: 'Homenajeado en 2023 entre los Médicos Mineiros Destacados por la AMMG.',
    timelineTitle: 'Línea de tiempo',
    timelineSubtitle: 'Principales hitos de una trayectoria dedicada a la medicina y al deporte',
    timeline: [
      { year: '1976', text: 'Inicio de los estudios de Medicina.' },
      { year: '1982', text: 'Graduación en Medicina por la UFJF.' },
      { year: '1983–1985', text: 'Formación complementaria en Río de Janeiro.' },
      { year: '1985', text: 'Inicio en el Tupi Football Club como médico.' },
      { year: '1992–1993', text: 'Presidencia de la Sociedad de Medicina y Cirugía de Juiz de Fora.' },
      { year: '2008', text: 'Campeón de la Taça Minas Gerais con el Tupi.' },
      { year: '2011', text: 'Título de la Série D brasileña con el Tupi.' },
      { year: '2014', text: 'Equipo de residencia en Ortopedia del HU-UFJF.' },
      { year: '2018', text: 'Cierre de su ciclo de 32 años en el Tupi.' },
      { year: '2023', text: 'Médicos Mineiros Destacados (AMMG).' },
      { year: '2026', text: '44 años de graduación y nueva identidad visual.' },
    ],
    locTitle: 'Dónde Atiendo',
    locSubtitle: 'Consultorio en el Centro Médico Rio Branco y guardias en el Hospital Unimed.',
    locRefTitle: 'Vínculos institucionales históricos',
    locRefBody:
      'Registros ligados al HU-UFJF, Hospital Monte Sinai y red pública de Juiz de Fora. Confirme horarios y convenios vigentes con el consultorio.',
    tourBtn: 'Tour en Video',
    expBtn: '+40 Años de Experiencia',
    locBtn: 'Dónde Atiendo',
  },
  fr: {
    kicker: 'Profil Professionnel',
    quote: '« Plus de quatre décennies dédiées à la médecine, au soin et au mouvement. »',
    metric1Value: '44 ans',
    metric1Label: 'depuis le diplôme de Médecine (UFJF, 1982)',
    metric2Value: '32 ans',
    metric2Label: 'de parcours au Tupi Football Club (1985–2018)',
    whoTitle: 'Dr José Roberto Maranhas Brandão',
    whoSubtitle: 'Orthopédie et Traumatologie · Chirurgie du Genou · CRM-MG 16833',
    bioP1:
      'Diplômé en médecine de l’Université Fédérale de Juiz de Fora (UFJF) en 1982, le Dr Maranhas cumule plus de quatre décennies d’expérience en orthopédie, traumatologie, chirurgie du genou, vidéo-arthroscopie et médecine du sport.',
    bioP2:
      'Pendant 32 ans au Tupi Football Club, il a également présidé la Société de Médecine et Chirurgie de Juiz de Fora (1992–1993), enseigné à la résidence du HU-UFJF et reçu la distinction AMMG en 2023.',
    idTitle: 'Identification professionnelle',
    idLine1: 'CRM-MG 16833 · RQE 20258',
    idLine2: 'Orthopédie et traumatologie, chirurgie du genou au Centro Médico Rio Branco.',
    eduTitle: 'Formation académique',
    eduBody:
      'Diplôme de médecine à l’UFJF (1982). Formation complémentaire à Rio de Janeiro (1983–1985) avec l’INTO et spécialisation à la PUC-RJ.',
    areaTitle: 'Domaines d’exercice',
    areaBody: 'Chirurgie du genou, vidéo-arthroscopie, médecine du sport et traumatologie.',
    driveCta: 'Galerie professionnelle',
    expKicker: 'Médecine, football et leadership',
    expTitle: '+40 Ans d’Expérience',
    expSubtitle: 'Jalons cliniques, sportifs et institutionnels sur plus de quatre décennies.',
    tupiTitle: '32 ans au Tupi Football Club',
    tupiLead:
      'Arrivé en 1985 comme médecin du club, il a dirigé le département médical et occupé la vice-présidence jusqu’en janvier 2018.',
    tupiBullets: [
      'Médecin et responsable du département médical.',
      'Vice-président général et vice-président du football.',
      'Taça Minas Gerais (2008), titre Série D (2011) et montées en 2013 et 2015.',
    ],
    communityTitle: 'Engagement médical',
    communityBody: 'Président de la Société de Médecine et Chirurgie de Juiz de Fora (1992–1993).',
    teachingTitle: 'Formation des médecins',
    teachingBody: 'Membre de l’équipe de résidence en orthopédie du HU-UFJF.',
    awardTitle: 'Reconnaissance institutionnelle',
    awardBody: 'Distingué en 2023 par l’AMMG parmi les médecins remarquables du Minas Gerais.',
    timelineTitle: 'Chronologie',
    timelineSubtitle: 'Étapes clés d’un parcours dédié à la médecine et au sport',
    timeline: [
      { year: '1976', text: 'Début des études de médecine.' },
      { year: '1982', text: 'Diplôme de médecine à l’UFJF.' },
      { year: '1983–1985', text: 'Formation complémentaire à Rio de Janeiro.' },
      { year: '1985', text: 'Entrée au Tupi Football Club comme médecin.' },
      { year: '1992–1993', text: 'Présidence de la Société de Médecine et Chirurgie.' },
      { year: '2008', text: 'Taça Minas Gerais avec le Tupi.' },
      { year: '2011', text: 'Champion du Brésil Série D avec le Tupi.' },
      { year: '2014', text: 'Équipe de résidence en orthopédie au HU-UFJF.' },
      { year: '2018', text: 'Fin de 32 années au Tupi Football Club.' },
      { year: '2023', text: 'Distinction AMMG des médecins du Minas Gerais.' },
      { year: '2026', text: '44 ans de médecine et nouvelle identité visuelle.' },
    ],
    locTitle: 'Où J’exerce',
    locSubtitle: 'Cabinet au Centro Médico Rio Branco et gardes à l’Hôpital Unimed.',
    locRefTitle: 'Parcours institutionnel à Juiz de Fora',
    locRefBody:
      'Liens institutionnels documentés avec le HU-UFJF, l’Hôpital Monte Sinai et le réseau public. Confirmez les horaires directement auprès du cabinet.',
    tourBtn: 'Visite en Vidéo',
    expBtn: '+40 Ans d’Expérience',
    locBtn: 'Où J’exerce',
  },
};

export function WhoAmIPage({
  lang,
  t,
  onNavigate,
}: {
  lang: Language;
  t: Translations;
  onNavigate: (route: RoutePath) => void;
}) {
  const c = ABOUT_CONTENT[lang] ?? ABOUT_CONTENT.pt;
  const gCopy = GALLERY_HEADING[lang] ?? GALLERY_HEADING.pt;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      else if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  return (
    <section className="py-14 md:py-20 bg-white dark:bg-[#081520]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B89242]">
              <UserRound className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{c.kicker}</span>
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#0B3954] dark:text-white leading-tight text-balance">
              {c.whoTitle}
            </h1>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#087E8B] dark:text-[#D4B46A]">
              <BadgeCheck className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{c.whoSubtitle}</span>
            </p>
            <div className="flex items-start gap-3 text-sm md:text-base text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              <GraduationCap
                className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-1"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <p>{c.bioP1}</p>
            </div>
            <div className="flex items-start gap-3 text-sm md:text-base text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              <Award
                className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-1"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <p>{c.bioP2}</p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/sobre/experiencia')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                {c.expBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/sobre/locais')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-white text-sm font-semibold hover:border-[#087E8B] transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                {c.locBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/sobre/tour-360')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#0B3954]/15 dark:border-white/15 text-[#087E8B] dark:text-[#BFD7EA] text-sm font-semibold hover:border-[#087E8B] transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4" strokeWidth={1.65} aria-hidden="true" />
                {c.tourBtn}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-[#0B3954]/10 dark:border-white/15 bg-[#E8F2F8] aspect-square max-h-[420px] w-full shadow-sm">
              <img
                src={DOCTOR_IMAGE}
                alt={c.whoTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0B3954] text-white rounded-xl p-5">
                <GraduationCap className="w-4 h-4 text-[#D4B46A] mb-2" strokeWidth={1.65} aria-hidden="true" />
                <p className="font-display text-3xl font-bold tabular-nums leading-none">
                  {c.metric1Value}
                </p>
                <p className="text-xs text-[#BFD7EA] mt-2 leading-snug">{c.metric1Label}</p>
              </div>
              <a
                href={TUPI_ARTICLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 hover:border-[#087E8B] text-[#0B3954] dark:text-white rounded-xl p-5 transition-colors block"
              >
                <Trophy className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] mb-2" strokeWidth={1.65} aria-hidden="true" />
                <p className="font-display text-3xl font-bold tabular-nums leading-none text-[#087E8B] dark:text-[#D4B46A]">
                  {c.metric2Value}
                </p>
                <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] mt-2 leading-snug">
                  {c.metric2Label}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#087E8B] dark:text-[#D4B46A] group-hover:underline">
                  {TUPI_LINK_LABEL[lang] ?? TUPI_LINK_LABEL.pt}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Highlight Quote Band */}
        <div className="rounded-2xl bg-[#0B3954] text-white px-7 py-8 md:px-12 md:py-10 text-center">
          <Quote className="w-6 h-6 mx-auto mb-3 text-[#D4B46A]/85" strokeWidth={1.5} aria-hidden="true" />
          <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-balance">
            {c.quote}
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 space-y-2.5">
            <ShieldCheck className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
            <h2 className="text-base font-semibold text-[#0B3954] dark:text-white">{c.idTitle}</h2>
            <p className="text-xs font-semibold text-[#B89242] tabular-nums">{c.idLine1}</p>
            <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              {c.idLine2}
            </p>
          </div>

          <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 space-y-2.5">
            <GraduationCap className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
            <h2 className="text-base font-semibold text-[#0B3954] dark:text-white">{c.eduTitle}</h2>
            <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              {c.eduBody}
            </p>
          </div>

          <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 space-y-2.5">
            <Stethoscope className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A]" />
            <h2 className="text-base font-semibold text-[#0B3954] dark:text-white">{c.areaTitle}</h2>
            <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              {c.areaBody}
            </p>
          </div>
        </div>

        {/* Inline Photo Gallery (replaces external link) */}
        <div className="space-y-5 pt-4 border-t border-[#0B3954]/10 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="inline-flex items-center gap-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B3954] dark:text-white">
                <Camera className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                <span>{gCopy.title}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#1F2937]/70 dark:text-[#BFD7EA]">
                {gCopy.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/agendamento')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold cursor-pointer self-start sm:self-auto shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              {t.nav.bookCta}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={photo.caption[lang] ?? photo.caption.pt}
                className="group relative rounded-2xl overflow-hidden border border-[#0B3954]/10 dark:border-white/10 bg-[#F4F9FC] dark:bg-[#0F2333] aspect-[4/5] text-left shadow-sm hover:shadow-md hover:border-[#087E8B] transition-all cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.caption[lang] ?? photo.caption.pt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${photo.position} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B3954]/80 via-[#0B3954]/30 to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 text-[11px] sm:text-xs font-medium text-white leading-snug line-clamp-2">
                  {photo.caption[lang] ?? photo.caption.pt}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_PHOTOS[lightboxIdx].caption[lang] ?? GALLERY_PHOTOS[lightboxIdx].caption.pt}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Fechar foto"
              className="absolute -top-12 right-0 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full max-h-[78vh] flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                }
                aria-label="Foto anterior"
                className="absolute left-2 sm:left-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#0B3954] shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                src={GALLERY_PHOTOS[lightboxIdx].src}
                alt={GALLERY_PHOTOS[lightboxIdx].caption[lang] ?? GALLERY_PHOTOS[lightboxIdx].caption.pt}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
                aria-label="Próxima foto"
                className="absolute right-2 sm:right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#0B3954] shadow-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-white/90 text-center font-medium">
              {GALLERY_PHOTOS[lightboxIdx].caption[lang] ?? GALLERY_PHOTOS[lightboxIdx].caption.pt}{' '}
              <span className="text-white/60 tabular-nums">
                ({lightboxIdx + 1}/{GALLERY_PHOTOS.length})
              </span>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export function ExperiencePage({
  lang,
  t,
  onNavigate,
}: {
  lang: Language;
  t: Translations;
  onNavigate: (route: RoutePath) => void;
}) {
  const c = ABOUT_CONTENT[lang] ?? ABOUT_CONTENT.pt;

  return (
    <section className="py-14 md:py-20 bg-white dark:bg-[#081520]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B89242]">
            <Trophy className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{c.expKicker}</span>
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#0B3954] dark:text-white leading-tight">
            {c.expTitle}
          </h1>
          <p className="inline-flex items-start gap-2.5 text-sm md:text-base text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
            <Clock className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0 mt-1" strokeWidth={1.65} aria-hidden="true" />
            <span>{c.expSubtitle}</span>
          </p>
        </div>

        {/* Highlight Pillars */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-[#0B3954]/10 flex items-center justify-center text-[#087E8B] dark:text-[#D4B46A]">
                <Trophy className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-[#0B3954] dark:text-white">
                {c.tupiTitle}
              </h2>
            </div>
            <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              {c.tupiLead}
            </p>
            <ul className="space-y-2 pt-1">
              {c.tupiBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0B3954] dark:text-[#E5EDF2]"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B89242] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
              <a
                href={TUPI_ARTICLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline"
              >
                {TUPI_LINK_LABEL[lang] ?? TUPI_LINK_LABEL.pt}
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2.5 text-[#087E8B] dark:text-[#D4B46A]">
                <Users className="w-5 h-5" />
                <h2 className="text-base font-semibold text-[#0B3954] dark:text-white">
                  {c.communityTitle}
                </h2>
              </div>
              <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
                {c.communityBody}
              </p>
            </div>

            <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2.5 text-[#087E8B] dark:text-[#D4B46A]">
                <GraduationCap className="w-5 h-5" />
                <h2 className="text-base font-semibold text-[#0B3954] dark:text-white">
                  {c.teachingTitle}
                </h2>
              </div>
              <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
                {c.teachingBody}
              </p>
            </div>

            <div className="bg-[#E8F2F8] dark:bg-[#0B3954] border border-[#087E8B]/20 dark:border-white/10 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2.5 text-[#B89242] dark:text-[#D4B46A]">
                <Award className="w-5 h-5" />
                <h2 className="text-base font-semibold text-[#0B3954] dark:text-white">
                  {c.awardTitle}
                </h2>
              </div>
              <p className="text-sm text-[#1F2937]/85 dark:text-[#BFD7EA] leading-relaxed">
                {c.awardBody}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline 1976 - 2026 */}
        <div className="space-y-6">
          <div className="border-b border-[#B89242]/50 pb-4">
            <h2 className="inline-flex items-center gap-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#0B3954] dark:text-white">
              <History className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
              <span>{c.timelineTitle}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#1F2937]/70 dark:text-[#BFD7EA] mt-1">
              {c.timelineSubtitle}
            </p>
          </div>

          <div className="divide-y divide-[#0B3954]/8 dark:divide-white/10">
            {c.timeline.map((item) => (
              <div
                key={item.year}
                className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-8 py-4 border-l-4 border-[#B89242] pl-5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3954] dark:text-[#D4B46A] tabular-nums w-32 shrink-0">
                  <CalendarDays className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{item.year}</span>
                </span>
                <p className="text-sm text-[#1F2937]/85 dark:text-[#E5EDF2]">
                  {item.text}{' '}
                  {item.year === '2018' && (
                    <a
                      href={TUPI_ARTICLE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline ml-1"
                    >
                      {TUPI_LINK_LABEL[lang] ?? TUPI_LINK_LABEL.pt}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/agendamento')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-semibold cursor-pointer"
          >
            <Calendar className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            {t.nav.bookCta}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/sobre/locais')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-white text-sm font-semibold hover:border-[#087E8B] transition-colors cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
            {c.locBtn}
          </button>
        </div>
      </div>
    </section>
  );
}

export function WhereIPracticePage({
  lang,
  t,
  onNavigate,
  externalMediaAllowed = true,
}: {
  lang: Language;
  t: Translations;
  onNavigate: (route: RoutePath) => void;
  externalMediaAllowed?: boolean;
}) {
  const c = ABOUT_CONTENT[lang] ?? ABOUT_CONTENT.pt;

  return (
    <section className="py-14 md:py-20 bg-white dark:bg-[#081520]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B89242]">
            <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{c.kicker}</span>
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#0B3954] dark:text-white">
            {c.locTitle}
          </h1>
          <p className="text-sm md:text-base text-[#1F2937]/75 dark:text-[#CBD9E4]">
            {c.locSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-7 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-semibold text-[#0B3954] dark:text-white">
                {t.about.cmrbTitle}
              </h2>
              <Building2 className="w-5 h-5 text-[#087E8B] shrink-0" />
            </div>
            <p className="text-sm text-[#1F2937]/80 dark:text-[#CBD9E4] leading-relaxed">
              {t.about.cmrbDesc}
            </p>
            <p className="text-xs font-medium text-[#0B3954] dark:text-[#BFD7EA] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#B89242] shrink-0 mt-0.5" />
              <span>{t.about.cmrbAddress}</span>
            </p>
            <div className="pt-3 border-t border-[#0B3954]/10 dark:border-white/10 text-xs text-[#1F2937]/80 dark:text-[#E5EDF2] space-y-1 tabular-nums">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#087E8B] dark:text-[#D4B46A]">
                <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.about.cmrbHoursTitle}</span>
              </p>
              <p>{t.booking.mon}</p>
              <p>{t.booking.tueThu}</p>
              <p>{t.booking.wedFri}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/agendamento')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#06636E] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                {t.nav.bookCta}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/sobre/tour-360')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A] hover:underline cursor-pointer"
              >
                <Video className="w-3.5 h-3.5" />
                {c.tourBtn}
              </button>
              <a
                href={CMRB_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] hover:underline"
              >
                {t.about.cmrbSiteCta}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-[#E8F2F8] dark:bg-[#0B3954] text-[#0B3954] dark:text-white border border-[#087E8B]/20 dark:border-[#0B3954] rounded-2xl p-7 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#B89242] dark:text-[#D4B46A] mb-1">
                    {t.about.unimedBadge}
                  </p>
                  <h2 className="text-xl font-semibold">{t.about.unimedTitle}</h2>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" />
              </div>
              <p className="text-sm text-[#1F2937]/80 dark:text-[#BFD7EA] leading-relaxed">
                {t.about.unimedDesc}
              </p>
            </div>
            <p className="text-xs text-[#0B3954]/85 dark:text-white/85 pt-4 border-t border-[#0B3954]/12 dark:border-white/15 leading-relaxed">
              {t.about.unimedNote}
            </p>
          </div>
        </div>

        <ClinicGoogleMap
          lang={lang}
          variant="locations"
          defaultLocation="cmrb"
          externalMediaAllowed={externalMediaAllowed}
        />

        <div className="rounded-2xl bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 p-6 md:p-7 space-y-2">
          <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3954] dark:text-white">
            <Building2 className="w-4 h-4 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
            <span>{c.locRefTitle}</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
            {c.locRefBody}
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#0B3954]/12 dark:border-white/15 bg-[#061826] h-[380px] sm:h-[460px] md:h-[520px] shadow-sm">
          <iframe
            src="https://player.cloudinary.com/embed/?cloud_name=rzeemx3b&public_id=WhatsApp_Video_2026-12-28_at_18.21.51"
            title={t.tour.title}
            className="w-full h-full border-0 block"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
