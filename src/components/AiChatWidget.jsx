import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Calendar, ArrowUpRight } from 'lucide-react';
import { companyData } from '../data/companyData';

const STARTER_PROMPTS = [
  'What is your management fee?',
  'How do diaspora landlords monitor properties?',
  'How does tenant screening work?',
  'Which areas in Nigeria do you cover?',
];

const INITIAL_MESSAGE = {
  role: 'assistant',
  content:
    'Hello — I’m the Royal Haven Assistant. Ask me about our 10% flat fee, 90% net rent remittance, tenant vetting, or diaspora property management.',
};

export default function AiChatWidget({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const whatsappUrl = `https://wa.me/${companyData.whatsapp}?text=Hello%20Royal%20Haven%20Realty,%20I%20would%20like%20to%20speak%20with%20a%20property%20manager.`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const timer = setTimeout(() => inputRef.current?.focus(), 180);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen]);

  const sendMessage = async (text) => {
    const trimmed = String(text || '').trim();
    if (!trimmed || isSending) return;

    setErrorMsg('');
    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsSending(true);

    try {
      // Send conversation history excluding the static greeting
      const historyPayload = nextMessages.slice(1).slice(-8);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historyPayload }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.reply) {
        throw new Error(data.error || 'Unable to reach our assistant right now.');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setErrorMsg(
        err.message || 'Connection issue. Please try again or message us directly on WhatsApp.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleBookConsultation = () => {
    setIsOpen(false);
    if (onOpenContact) {
      onOpenContact({ service: 'Full Property Management' });
    }
  };

  return (
    <>
      {/* Floating Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Royal Haven AI Assistant"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-[148px] left-4 right-4 sm:left-auto sm:right-6 sm:w-[390px] z-50 rounded-[22px] overflow-hidden bg-white border border-black/[0.08] shadow-[0_12px_40px_rgba(15,23,42,0.18),0_2px_8px_rgba(15,23,42,0.08)] flex flex-col"
          >
            {/* Deep Slate Liquid Glass Header */}
            <div className="bg-[#0F172A]/95 backdrop-blur-xl text-white px-5 py-4 flex items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#E5C17B] shrink-0">
                  <Bot className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-serif text-base font-semibold text-white leading-tight truncate">
                    Royal Haven Assistant
                  </h2>
                  <p className="text-xs text-slate-300 truncate">
                    Property management &amp; landlord guide
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Solid Crisp White Message Feed */}
            <div
              ref={scrollRef}
              className="px-4 py-4 space-y-3 max-h-[320px] sm:max-h-[350px] overflow-y-auto bg-white"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={idx}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[15px] leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-[#8A6218] text-white rounded-br-md'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] rounded-bl-md border border-black/[0.04]'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-[#F5F5F7] border border-black/[0.04] text-sm text-slate-600">
                    Thinking…
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-1.5"
                >
                  <p>{errorMsg}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#15803D] underline"
                  >
                    <span>Message us on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Quick-Starter Chips (shown before user sends first message) */}
              {messages.length === 1 && !isSending && (
                <div className="pt-1 flex flex-wrap gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs sm:text-[13px] font-medium text-slate-800 bg-[#F5F5F7] hover:bg-slate-200/80 border border-black/[0.06] px-3 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Lead Handoff Bar */}
            <div className="px-4 py-2 bg-[#F5F5F7] border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={handleBookConsultation}
                className="inline-flex items-center gap-1.5 font-medium text-[#8A6218] hover:text-[#724F12] cursor-pointer py-1"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book consultation</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#15803D] hover:underline py-1"
              >
                <span>Continue on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Input Form (16px font prevents iOS zoom) */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-black/[0.07] flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                maxLength={500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Ask Royal Haven Assistant"
                className="flex-1 min-h-[42px] px-3.5 py-2 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-base sm:text-sm text-[#1D1D1F] placeholder-slate-500 focus:outline-none focus:border-[#8A6218]"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-[#8A6218] hover:bg-[#724F12] disabled:opacity-45 text-white flex items-center justify-center apple-press cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill — Stacked cleanly right above WhatsApp */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Royal Haven Assistant' : 'Open Royal Haven AI Assistant'}
        aria-expanded={isOpen}
        className="fixed bottom-[86px] right-6 z-50 inline-flex items-center justify-center gap-2.5 w-[52px] h-[52px] sm:w-auto sm:h-auto sm:min-h-[52px] sm:px-4 sm:py-3 rounded-full bg-[#0F172A]/92 hover:bg-[#0F172A] backdrop-blur-xl text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_24px_rgba(15,23,42,0.28)] apple-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#E5C17B] shrink-0" aria-hidden="true" />
        ) : (
          <Bot className="w-7 h-7 sm:w-6 sm:h-6 text-[#E5C17B] shrink-0" strokeWidth={2.1} aria-hidden="true" />
        )}
        <span className="hidden sm:inline text-[15px] font-medium">
          {isOpen ? 'Close chat' : 'Ask Royal Haven'}
        </span>
      </button>
    </>
  );
}
