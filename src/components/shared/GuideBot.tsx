// ============================================================
// src/components/shared/GuideBot.tsx
// Pre-built, deterministic Demo Guide Chatbot for OpenAir Assistant
// Zero network calls; answers "how to use this app" questions in EN/HI
// ============================================================

import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { UI_STRINGS } from '../../lib/constants/i18n';
import type { LanguageCode } from '../../types';

interface ChatMessage {
  readonly id: string;
  readonly sender: 'bot' | 'user';
  readonly text: string;
}

interface DemoFaq {
  readonly id: string;
  readonly keywords: readonly string[];
  readonly question: Record<LanguageCode, string>;
  readonly answer: Record<LanguageCode, string>;
}

const DEMO_FAQS: readonly DemoFaq[] = [
  {
    id: 'city',
    keywords: ['city', 'aqi', 'air pulse', 'household', 'शहर', 'एयर पल्स'],
    question: {
      en: 'How do I check my city AQI?',
      hi: 'मैं अपने शहर का AQI कैसे देखूं?',
    },
    answer: {
      en: 'Open "01 Air Pulse" in the left sidebar, pick any of the 48 Indian cities under "Choose your city", and select your Household profile to see safe outdoor minutes, 3-day outlook, and respirator guidance.',
      hi: 'बाईं साइडबार में "01 एयर पल्स" खोलें, "अपना शहर चुनें" से 48 शहरों में से एक चुनें और अपनी परिवार प्रोफ़ाइल सेट करें।',
    },
  },
  {
    id: 'planner',
    keywords: ['daylight', 'planner', 'schedule', 'window', 'डेलाइट', 'शेड्यूल'],
    question: {
      en: 'How does Daylight Planner work?',
      hi: 'डेलाइट प्लानर कैसे काम करता है?',
    },
    answer: {
      en: 'Go to "02 Daylight Planner", choose a profile card (like Respiratory Care or Daily Commuter), and click "Build Clean-Air Schedule" to get hour-by-hour outdoor windows.',
      hi: '"02 डेलाइट प्लानर" पर जाएं, अपनी प्रोफ़ाइल चुनें और "स्वच्छ-वायु शेड्यूल बनाएं" पर क्लिक करें।',
    },
  },
  {
    id: 'routes',
    keywords: ['route', 'commute', 'travel', 'path', 'रूट', 'मार्ग'],
    question: {
      en: 'How do I find a cleaner route?',
      hi: 'कम प्रदूषण वाला रास्ता कैसे खोजें?',
    },
    answer: {
      en: 'Open "03 Clean Route Finder", select your Starting and Destination districts, and it calculates the lowest-exposure path plus compares Metro, Bus, Cab, Cycling, and Walking.',
      hi: '"03 क्लीन रूट फाइंडर" खोलें, प्रारंभिक और गंतव्य क्षेत्र चुनें, और सबसे कम प्रदूषण वाला मार्ग व यात्रा विकल्प देखें।',
    },
  },
  {
    id: 'indoor',
    keywords: ['indoor', 'cadr', 'room', 'purifier', 'hepa', 'इनडोर', 'कमरा'],
    question: {
      en: 'How do I calculate room CADR?',
      hi: 'कमरे का CADR कैसे निकालें?',
    },
    answer: {
      en: 'Visit "04 Indoor Air Shield", pick a room preset or enter your Floor Area and Ceiling Height, and toggle sealing/HEPA to see target CADR (CFM) and estimated indoor PM2.5.',
      hi: '"04 इनडोर एयर शील्ड" में कमरे का क्षेत्रफल और छत की ऊँचाई डालें, और लक्ष्य CADR व इनडोर PM2.5 देखें।',
    },
  },
  {
    id: 'compare',
    keywords: ['compare', 'benchmark', 'two cities', 'तुलना', 'दो शहर'],
    question: {
      en: 'How do I compare two cities?',
      hi: 'दो शहरों की तुलना कैसे करें?',
    },
    answer: {
      en: 'Select "06 City Benchmark" from the sidebar, choose Primary City and Comparison City, and view side-by-side AQI, PM2.5, and which city is cleaner.',
      hi: 'साइडबार से "06 शहर तुलना" चुनें और दो शहरों का AQI व PM2.5 साथ-साथ देखें।',
    },
  },
  {
    id: 'lang',
    keywords: ['hindi', 'theme', 'dark', 'language', 'हिन्दी', 'थीम'],
    question: {
      en: 'How do I switch to Hindi or Dark Mode?',
      hi: 'हिन्दी या डार्क मोड कैसे चालू करें?',
    },
    answer: {
      en: 'Use the "EN / हिन्दी" buttons and "Dark Mode / Light Mode" button at the bottom of the left sidebar.',
      hi: 'बाईं साइडबार के नीचे "EN / हिन्दी" और "डार्क मोड / लाइट मोड" बटन का उपयोग करें।',
    },
  },
];

export function matchDemoAnswer(query: string, lang: LanguageCode): string {
  const normalized = query.trim().toLowerCase();
  for (const faq of DEMO_FAQS) {
    if (faq.keywords.some((kw) => normalized.includes(kw.toLowerCase()))) {
      return faq.answer[lang];
    }
  }
  return lang === 'hi'
    ? 'आप ऊपर दिए गए त्वरित प्रश्नों पर क्लिक करके एयर पल्स, डेलाइट प्लानर, क्लीन रूट, इनडोर शील्ड या शहर तुलना के बारे में जान सकते हैं।'
    : 'Tap any quick question above or ask about Air Pulse, Daylight Planner, Clean Route Finder, Indoor Air Shield, City Benchmark, or Hindi/Dark Mode.';
}

export const GuideBot: React.FC = () => {
  const { language } = useAppContext();
  const t = UI_STRINGS[language].guideBot;
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const handleFaqClick = (faq: DemoFaq) => {
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: faq.question[language] };
    const botMsg: ChatMessage = { id: `b-${Date.now() + 1}`, sender: 'bot', text: faq.answer[language] };
    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const botMsg: ChatMessage = { id: `b-${Date.now() + 1}`, sender: 'bot', text: matchDemoAnswer(trimmed, language) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed right-5 bottom-5 z-40">
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.title}
          className="mb-3 flex w-80 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-96 dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <div>
              <h3 className="text-sm font-bold">{t.title}</h3>
              <p className="text-[11px] text-emerald-50">{t.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close guide"
              className="rounded-lg px-2 py-1 text-xs font-bold hover:bg-white/20"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            {DEMO_FAQS.map((faq) => (
              <button
                key={faq.id}
                type="button"
                onClick={() => handleFaqClick(faq)}
                className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800/60 dark:bg-slate-800 dark:text-emerald-300"
              >
                {faq.question[language]}
              </button>
            ))}
          </div>

          <div className="max-h-56 space-y-2 overflow-y-auto p-3 text-xs">
            {messages.length === 0 && (
              <p className="text-slate-500 dark:text-slate-400">
                {language === 'hi'
                  ? 'नमस्ते! इस ऐप के किसी भी हिस्से को समझने के लिए ऊपर दिए गए प्रश्न चुनें।'
                  : 'Hi! Pick any question above to see how to use OpenAir Assistant.'}
              </p>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl px-3 py-2 leading-relaxed ${
                  m.sender === 'user'
                    ? 'ml-8 bg-emerald-600 text-white'
                    : 'mr-6 bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-200 p-2.5 dark:border-slate-800">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              {t.send}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <span aria-hidden="true">?</span>
        <span>{t.buttonLabel}</span>
      </button>
    </div>
  );
};
