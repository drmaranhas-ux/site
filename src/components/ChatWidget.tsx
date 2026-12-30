import { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Mic,
  Volume2,
  Loader2,
} from 'lucide-react';
import type { Language, Translations } from '../lib/i18n';
import { WHATSAPP_URL } from '../lib/schedule';
import { BrandSymbol } from './BrandLogo';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatWidgetProps {
  t: Translations;
  lang: Language;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SPEECH_LANG_MAP: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
};

export function ChatWidget({ t, lang, isOpen, onToggle }: ChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: t.chat.welcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        return [{ role: 'assistant', text: t.chat.welcome }];
      }
      return prev;
    });
  }, [lang, t.chat.welcome]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || loading) return;

    const nextHistory = [...messages, { role: 'user' as const, text: clean }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          language: lang,
          history: messages.slice(-8),
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text:
              data.error ||
              'Não foi possível responder agora. Você também pode falar pelo WhatsApp (32) 3228-9999.',
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply! }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Erro de conexão com o assistente virtual. Tente novamente ou chame no WhatsApp (32) 3228-9999.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      return;
    }
    const rec = new SR();
    rec.lang = SPEECH_LANG_MAP[lang];
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput(transcript);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = SPEECH_LANG_MAP[lang];
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[calc(100vw-2.5rem)] sm:w-[370px] h-[500px] max-h-[72vh] bg-white dark:bg-[#0B1E2D] border border-[#0B3954]/15 dark:border-white/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-[#087E8B] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <BrandSymbol className="w-4 h-4" alt="" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold truncate">{t.chat.title}</h3>
                <p className="text-[11px] text-[#BFD7EA] truncate">{t.chat.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Fechar assistente"
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F5F5] dark:bg-[#081520]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#087E8B] text-white rounded-br-sm'
                      : 'bg-white dark:bg-[#0F2333] text-[#1F2937] dark:text-[#EDF3F7] border border-[#0B3954]/10 dark:border-white/10 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => speakText(msg.text)}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#087E8B] dark:text-[#BFD7EA] hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-3 h-3" />
                    {t.chat.readReply}
                  </button>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#0B3954] dark:text-[#BFD7EA] bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl px-3 py-2 w-fit">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#087E8B]" />
                <span>Pensando...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Buttons */}
          {messages.length <= 2 && (
            <div className="px-3 pt-2 pb-1 bg-white dark:bg-[#0B1E2D] border-t border-[#0B3954]/10 dark:border-white/10 flex flex-wrap gap-1.5">
              {[t.chat.quick1, t.chat.quick2, t.chat.quick3, t.chat.quick4].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-[11px] px-2.5 py-1 rounded-md bg-[#E8F2F8] dark:bg-white/10 text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#087E8B] hover:text-white transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white dark:bg-[#0B1E2D] border-t border-[#0B3954]/10 dark:border-white/10 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleVoiceInput}
              aria-label={t.chat.voiceAsk}
              className={`p-2 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                listening
                  ? 'bg-red-500 border-red-500 text-white'
                  : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#BFD7EA] hover:bg-[#E8F2F8] dark:hover:bg-white/10'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chat.placeholder}
              className="flex-1 text-xs sm:text-sm px-3 py-2 rounded-lg border border-[#0B3954]/15 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#081520] text-[#1F2937] dark:text-white outline-none focus:border-[#087E8B]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.chat.send}
              className="p-2 rounded-lg bg-[#087E8B] hover:bg-[#06636E] disabled:opacity-40 text-white transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-center text-[#1F2937]/50 dark:text-[#BFD7EA]/60 bg-white dark:bg-[#0B1E2D] pb-2 px-3">
            {t.chat.disclaimer}
          </p>
        </div>
      )}

      {/* WhatsApp Icon Positioned Directly ABOVE the AI Chat Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        title={t.chat.whatsappTooltip}
        aria-label={t.chat.whatsappTooltip}
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        <i className="bi bi-whatsapp text-[24px] leading-none" aria-hidden="true" />
      </a>

      {/* AI Chat Trigger Button */}
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        aria-label={t.chat.title}
        title={t.chat.title}
        className="w-12 h-12 rounded-full bg-[#087E8B] hover:bg-[#06636E] text-white border border-white/60 shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <BrandSymbol className="w-6 h-6" alt={t.chat.title} />
        )}
      </button>
    </div>
  );
}
