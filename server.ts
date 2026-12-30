import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);
const APP_VERSION = '2026.12.30-v1';

app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));

// Shared Gemini client (server-side only)
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const chatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  text: z.string().min(1).max(1500),
});

const chatRequestSchema = z.object({
  message: z.string().min(1).max(1500),
  language: z.enum(['pt', 'en', 'es', 'fr']).default('pt'),
  history: z.array(chatMessageSchema).max(10).optional().default([]),
});

const SYSTEM_INSTRUCTIONS: Record<string, string> = {
  pt: `Você é a assistente virtual oficial do consultório do Dr. José Roberto Maranhas Júnior, médico Ortopedista e Traumatologista (CRM-MG 16833), que atende no Centro Médico Rio Branco (CMRB) em Juiz de Fora - MG.
Informações verificadas do consultório:
- Médico: Dr. José Roberto Maranhas Júnior — Ortopedista e Traumatologista (CRM-MG 16833).
- Endereço principal: Centro Médico Rio Branco (CMRB), Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG, CEP 36035-000 (no mesmo endereço desde 1992).
- Telefone e WhatsApp: (32) 3228-9999.
- E-mail: cmrb@cmrbjf.com.br | Site oficial do CMRB: https://www.cmrbjf.com.br
- Horários de consulta no Centro Médico Rio Branco:
  • Segunda-feira: 16h às 18h
  • Terça e Quinta-feira: 8h30 às 12h
  • Quarta e Sexta-feira: 10h às 12h
- Hospital Unimed Juiz de Fora: o Dr. José Roberto atua em regime de plantão (traumatologia e urgências).
- Áreas de foco: Consulta Ortopédica Completa, Joelho e Articulações, Trauma e Fraturas, Coluna e Postura, além de orientação para exames e reabilitação integrados à estrutura do CMRB (Hospital-Dia, Diagnóstico por Imagem e Fisioterapia).
- Regras de conduta: seja acolhedora, clara, objetiva e profissional (máximo 3 parágrafos curtos). Sempre que apropriado, oriente o paciente a agendar pela seção "Agendar Online" do site ou pelo WhatsApp (32) 3228-9999. Nunca forneça diagnóstico médico definitivo nem prescreva medicamentos; em casos de dor intensa, trauma agudo ou urgência, recomende procurar atendimento médico presencial imediato (como o plantão no Hospital Unimed ou Pronto Atendimento Ortopédico do CMRB). Responda sempre em Português do Brasil.`,
  en: `You are the official virtual assistant for Dr. José Roberto Maranhas Júnior, Orthopedic Surgeon and Traumatologist (CRM-MG 16833), practicing at Centro Médico Rio Branco (CMRB) in Juiz de Fora, Minas Gerais, Brazil.
Verified details:
- Address: Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG, Brazil (ZIP 36035-000).
- Phone / WhatsApp: +55 (32) 3228-9999 | Email: cmrb@cmrbjf.com.br | CMRB site: https://www.cmrbjf.com.br
- Consultation hours at CMRB: Mondays 16:00–18:00; Tuesdays & Thursdays 08:30–12:00; Wednesdays & Fridays 10:00–12:00.
- Hospital Unimed Juiz de Fora: on-call trauma & urgent orthopedic care.
- Specialties: Orthopedic Consultation, Knee & Joint Care, Trauma & Fracture Care, Spine & Posture Care.
- Be warm, concise, and professional (max 3 short paragraphs). Encourage booking online or via WhatsApp. Never diagnose or prescribe; advise immediate in-person emergency care for severe trauma. Respond in English.`,
  es: `Eres la asistente virtual oficial del consultorio del Dr. José Roberto Maranhas Júnior, Ortopedista y Traumatólogo (CRM-MG 16833), en el Centro Médico Rio Branco (CMRB) en Juiz de Fora - MG, Brasil.
Datos verificados:
- Dirección: Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG, Brasil (CEP 36035-000).
- Teléfono / WhatsApp: +55 (32) 3228-9999 | Correo: cmrb@cmrbjf.com.br | Sitio CMRB: https://www.cmrbjf.com.br
- Horarios en CMRB: Lunes 16:00–18:00; Martes y Jueves 08:30–12:00; Miércoles y Viernes 10:00–12:00.
- Hospital Unimed Juiz de Fora: guardia de traumatología y urgencias.
- Áreas de atención: Consulta Ortopédica, Rodilla y Articulaciones, Trauma y Fracturas, Columna y Postura.
- Sé cálida, clara y breve (máximo 3 párrafos cortos). Orienta al paciente a agendar online o por WhatsApp. Nunca des diagnósticos ni recetas; ante emergencias recomienda atención médica presencial inmediata. Responde en Español.`,
  fr: `Vous êtes l'assistante virtuelle officielle du cabinet du Dr José Roberto Maranhas Júnior, Chirurgien Orthopédiste et Traumatologue (CRM-MG 16833), au Centro Médico Rio Branco (CMRB) à Juiz de Fora - MG, Brésil.
Informations vérifiées :
- Adresse : Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG, Brésil (CEP 36035-000).
- Téléphone / WhatsApp : +55 (32) 3228-9999 | E-mail : cmrb@cmrbjf.com.br | Site CMRB : https://www.cmrbjf.com.br
- Horaires au CMRB : Lundi 16h–18h ; Mardi et Jeudi 8h30–12h ; Mercredi et Vendredi 10h–12h.
- Hospital Unimed Juiz de Fora : gardes de traumatologie et urgences.
- Domaines : Consultation Orthopédique, Genou et Articulations, Traumatologie et Fractures, Colonne et Posture.
- Soyez chaleureuse, concise et professionnelle (max 3 courts paragraphes). Orientez vers la prise de rendez-vous en ligne ou WhatsApp. Ne posez jamais de diagnostic médical ni de prescription. Répondez en Français.`,
};

// Public version check for the update-available arrow icon
app.get('/api/version', (_req, res) => {
  res.json({
    version: APP_VERSION,
    updatedAt: '2026-12-30T00:00:00Z',
  });
});

// AI Conversational Agent endpoint using Gemini Interactions API
app.post('/api/chat', async (req, res) => {
  const parsed = chatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Mensagem inválida. Verifique o conteúdo e tente novamente.',
    });
    return;
  }

  if (!ai) {
    res.status(503).json({
      error:
        'O serviço de assistente virtual está temporariamente indisponível. Por favor, verifique a chave de API nas configurações ou utilize o WhatsApp (32) 3228-9999.',
    });
    return;
  }

  const { message, language, history } = parsed.data;
  const systemInstruction = SYSTEM_INSTRUCTIONS[language] || SYSTEM_INSTRUCTIONS.pt;

  try {
    // Build stateless multi-turn input array following Interactions API contract
    const inputBlocks: Array<{
      type: 'user_input' | 'model_output';
      content: Array<{ type: 'text'; text: string }>;
    }> = [];

    for (const item of history.slice(-8)) {
      inputBlocks.push({
        type: item.role === 'user' ? 'user_input' : 'model_output',
        content: [{ type: 'text', text: item.text }],
      });
    }

    inputBlocks.push({
      type: 'user_input',
      content: [{ type: 'text', text: message }],
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputBlocks,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const replyText = interaction.output_text?.trim();
    if (!replyText) {
      res.status(502).json({
        error: 'Não foi possível gerar uma resposta agora. Tente novamente em instantes.',
      });
      return;
    }

    res.json({ reply: replyText });
  } catch (err: unknown) {
    const status =
      typeof err === 'object' && err !== null && 'status' in err
        ? Number((err as { status?: number }).status)
        : 500;
    const messageText =
      err instanceof Error ? err.message : 'Erro interno ao consultar o assistente virtual.';

    console.error('Gemini API error:', status, messageText);

    if (status === 401 || status === 403 || messageText.includes('API_KEY_INVALID')) {
      res.status(status === 403 ? 403 : 400).json({
        error:
          'Verifique a chave de API do Gemini no painel Settings > Secrets para ativar o assistente.',
      });
      return;
    }

    if (status === 429 || messageText.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error:
          'Limite temporário atingido para o assistente virtual. Tente novamente em alguns minutos ou chame no WhatsApp (32) 3228-9999.',
      });
      return;
    }

    res.status(500).json({
      error:
        'Não foi possível processar sua pergunta agora. Você pode agendar ou falar diretamente pelo WhatsApp (32) 3228-9999.',
    });
  }
});

// Mount Vite middlewares in development, static dist in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
