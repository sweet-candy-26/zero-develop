import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Shield } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface FAQSectionProps {
  language: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ language }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const t = TRANSLATIONS[language].faq;

  const toggle = (id: string) => {
    cyberAudio.playClick(950);
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 relative border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/25 text-cyan-glow text-xs font-mono tracking-widest uppercase mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            {t.title} <span className="text-cyan-glow glow-text-cyan">{t.titleHighlight}</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base font-sans">
            {t.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const category = language === 'bn' ? faq.categoryBn : faq.category;
            const question = language === 'bn' ? faq.questionBn : faq.question;
            const answer = language === 'bn' ? faq.answerBn : faq.answer;

            return (
              <div
                key={faq.id}
                className="glass-panel rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-glow/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-black/60 border border-cyan-glow/30 flex items-center justify-center shrink-0 text-cyan-glow font-mono text-xs font-bold">
                      ?
                    </span>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                        {category}
                      </span>
                      <span className="text-sm sm:text-base font-display font-bold text-white">
                        {question}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-cyan-glow shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed border-t border-slate-800/80 bg-black/40">
                        {answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
