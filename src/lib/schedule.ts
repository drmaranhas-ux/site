export const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=553232289999&text=Ol%C3%A1%21+Vim+do+site+e+quero+agendar+uma+consulta.&type=phone_number&app_absent=0';

export const CMRB_SITE_URL = 'https://www.cmrbjf.com.br/';
export const TEAM_DRIVE_URL =
  'https://drive.google.com/drive/folders/1K4NpQhAqB-WjYQhuAJN1EQVypTRsFU2a?usp=drive_link';

export type ServiceId = 'consultation' | 'knee' | 'fracture' | 'spine';

// Exact official consultation schedule at Centro Médico Rio Branco:
// Monday (1): 16:00 - 18:00
// Tuesday (2) & Thursday (4): 08:30 - 12:00
// Wednesday (3) & Friday (5): 10:00 - 12:00
export function getTimeSlotsForDate(dateStr: string): string[] {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return [];
  const [year, month, day] = dateStr.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  const dayOfWeek = dateObj.getDay();

  switch (dayOfWeek) {
    case 1: // Segunda-feira: 16h às 18h
      return ['16:00', '16:30', '17:00', '17:30', '18:00'];
    case 2: // Terça-feira: 8:30 às 12h
    case 4: // Quinta-feira: 8:30 às 12h
      return ['08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00'];
    case 3: // Quarta-feira: 10h às 12h
    case 5: // Sexta-feira: 10h às 12h
      return ['10:00', '10:30', '11:00', '11:30', '12:00'];
    default:
      return [];
  }
}

export function getNextAvailableDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 6) {
    d.setDate(d.getDate() + 1);
  }
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function getTodayISO(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function formatDateBR(dateStr: string): string {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function generateConfirmationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'MR-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function buildWhatsappBookingUrl(params: {
  name: string;
  serviceTitle: string;
  date: string;
  timeSlot: string;
  code: string;
}): string {
  const msg = `Olá! Solicitei uma consulta online no site do Dr. José Roberto Maranhas Júnior.\n• Paciente: ${params.name}\n• Especialidade: ${params.serviceTitle}\n• Data: ${formatDateBR(params.date)} às ${params.timeSlot}\n• Código: ${params.code}`;
  return `https://api.whatsapp.com/send/?phone=553232289999&text=${encodeURIComponent(msg)}&type=phone_number&app_absent=0`;
}

export const INITIAL_CURATED_TESTIMONIALS = [
  {
    id: 'curated-1',
    authorName: 'Carlos Eduardo Mendonça',
    treatment: 'Joelho e Articulações',
    rating: 5,
    comment:
      'Atendimento extremamente atencioso no Centro Médico Rio Branco. O Dr. José Roberto explicou minha ressonância do joelho com muita clareza e conduziu meu tratamento conservador com total segurança.',
    dateLabel: 'Outubro 2026',
  },
  {
    id: 'curated-2',
    authorName: 'Helena Ribeiro Andrade',
    treatment: 'Consulta Ortopédica',
    rating: 5,
    comment:
      'Pontualidade, escuta humana e muita confiança desde a primeira consulta. Consegui resolver uma dor crônica que me limitava há meses e hoje retomei minhas caminhadas.',
    dateLabel: 'Novembro 2026',
  },
  {
    id: 'curated-3',
    authorName: 'Roberto Silveira Campos',
    treatment: 'Trauma e Fraturas',
    rating: 5,
    comment:
      'Fui atendido pelo Dr. Maranhas no plantão do Hospital Unimed após uma fratura no punho e continuei o acompanhamento no CMRB. Cuidado impecável em todas as etapas até minha recuperação.',
    dateLabel: 'Dezembro 2026',
  },
];
