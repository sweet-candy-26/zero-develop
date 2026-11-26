import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Crosshair, ChevronRight, Zap, Radio, Lock } from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface HeroProps {
  language: Language;
  onInitializeBooking: () => void;
  onExploreCapabilities: () => void;
}

const DECODE_WORDS_EN = [
  'OFFENSIVE SECURITY',
  'ZERO-DAY DISCOVERY',
  'TACTICAL HARDENING',
  'ADVERSARIAL RED TEAM',
  'DIGITAL FORENSICS',
];

const DECODE_WORDS_BN = [
  'অফেন্সিভ সাইবার ডিফেন্স',
  'জিরো-ডে এক্সপ্লয়েট হান্টিং',
  'ট্যাকটিক্যাল ইনফ্রা হার্ডেনিং',
  'রেড টিম অনুপ্রবেশ সিমুলেশন',
  'ডিজিটাল মেমোরি ফরেনসিক্স',
];

export const Hero: React.FC<HeroProps> = ({
  language,
  onInitializeBooking,
  onExploreCapabilities,
}) => {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isScrambling, setIsScrambling] = useState(false);

  const t = TRANSLATIONS[language].hero;
  const activeWords = language === 'bn' ? DECODE_WORDS_BN : DECODE_WORDS_EN;

  // Cipher Scramble Effect
  useEffect(() => {
    const target = activeWords[currentWordIdx % activeWords.length];
    const chars = '01#$@&%*<>[]{}!/?=X';
    let iteration = 0;
    setIsScrambling(true);

    const interval = setInterval(() => {
      setDisplayText(
        target
          .split('')
          .map((char, index) => {
            if (index < iteration) {
              return target[index];
            }
            if (char === ' ' || char === '-') return char;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= target.length) {
        clearInterval(interval);
        setIsScrambling(false);
      }
      iteration += 1 / 2;
    }, 30);

    const timeout = setTimeout(() => {
      setCurrentWordIdx((prev) => (prev + 1) % activeWords.length);
    }, 4200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [currentWordIdx, language, activeWords]);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-cyan-glow/10 via-emerald-tactical/5 to-transparent blur-[140px] pointer-events-none" />

      {/* Military HUD grid lines */}
      <div className="absolute inset-x-0 top-32 h-[1px] bg-gradient-to-r from-transparent via-cyan-glow/20 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-24 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Operational Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center md:justify-start mb-6"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/60 border border-cyan-glow/30 backdrop-blur-md shadow-neon-cyan">
            <span className="w-2 h-2 rounded-full bg-cyan-glow animate-ping" />
            <span className="text-[11px] font-mono text-cyan-glow tracking-widest uppercase font-semibold">
              {t.statusBadge}
            </span>
            <Radio className="w-3.5 h-3.5 text-cyan-glow/80" />
          </div>
        </motion.div>

        {/* Main Headline */}
        <div className="max-w-4xl text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08]"
          >
            {t.headlinePart1} <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-glow to-emerald-tactical">
              {t.headlineHighlight}
            </span>
          </motion.h1>

          {/* Glitch / Cipher Sub-Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-4 flex items-center justify-center md:justify-start gap-2 font-mono text-sm sm:text-lg text-cyan-glow font-bold tracking-wider"
          >
            <span className="text-slate-500">&gt; {t.missionTarget}:</span>
            <span
              className={`px-2 py-0.5 rounded bg-cyan-glow/10 border border-cyan-glow/30 min-w-[240px] ${
                isScrambling ? 'text-cyan-glow/90' : 'text-emerald-tactical'
              }`}
            >
              [{displayText}]
            </span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-6 text-base sm:text-xl text-slate-300 font-sans max-w-2xl leading-relaxed"
          >
            {t.subheadline}
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <button
              onClick={() => {
                cyberAudio.playAuthorize();
                onInitializeBooking();
              }}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-glow via-cyan-400 to-cyan-glow text-black font-mono font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-neon-cyan hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group"
            >
              <Lock className="w-4 h-4 text-black group-hover:rotate-12 transition-transform" />
              <span>{t.initBooking}</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => {
                cyberAudio.playClick(900);
                onExploreCapabilities();
              }}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-obsidian-card border border-slate-700/80 hover:border-cyan-glow/60 text-slate-200 hover:text-cyan-glow font-mono text-sm tracking-wider flex items-center justify-center gap-2.5 backdrop-blur-md transition-all duration-200 hover:bg-cyan-glow/5"
            >
              <Crosshair className="w-4 h-4 text-cyan-glow" />
              <span>{t.exploreCapabilities}</span>
            </button>
          </motion.div>
        </div>

        {/* Live Telemetry Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-16 pt-8 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {/* Metric 1 */}
          <div className="glass-panel p-4 rounded-xl relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-glow" />
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-white flex items-center gap-1">
              <span>940</span>
              <span className="text-cyan-glow">+</span>
            </div>
            <div className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-glow" />
              {t.metrics.audited}
            </div>
          </div>

          {/* Metric 2 */}
          <div className="glass-panel p-4 rounded-xl relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-crimson-tactical" />
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-white flex items-center gap-1">
              <span>2,850</span>
              <span className="text-crimson-tactical">+</span>
            </div>
            <div className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-crimson-tactical" />
              {t.metrics.exploitsPatched}
            </div>
          </div>

          {/* Metric 3 */}
          <div className="glass-panel p-4 rounded-xl relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-tactical" />
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-white flex items-center gap-1">
              <span>&lt; 60</span>
              <span className="text-emerald-tactical">{language === 'bn' ? 'মিনিট' : 'MIN'}</span>
            </div>
            <div className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5 text-emerald-tactical" />
              {t.metrics.responseTime}
            </div>
          </div>

          {/* Metric 4 */}
          <div className="glass-panel p-4 rounded-xl relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-glow" />
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-white flex items-center gap-1">
              <span>100</span>
              <span className="text-cyan-glow">%</span>
            </div>
            <div className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyan-glow" />
              {t.metrics.confidentiality}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
