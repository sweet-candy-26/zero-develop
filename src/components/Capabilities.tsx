import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, Crosshair, Radar, Binary, Flame, Cpu, Crown, 
  ArrowRight, CheckCircle2, AlertOctagon, Terminal
} from 'lucide-react';
import { CAPABILITIES } from '../data/capabilities';
import type { Capability } from '../data/capabilities';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface CapabilitiesProps {
  language: Language;
  onSelectAndBook: (serviceId: string) => void;
}

export const Capabilities: React.FC<CapabilitiesProps> = ({ language, onSelectAndBook }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const t = TRANSLATIONS[language].capabilities;

  const categories = [
    { key: 'All', label: t.filterAll },
    { key: 'Offensive Security', label: t.filterOffensive },
    { key: 'Defense & Hardening', label: t.filterDefense },
    { key: 'Forensics & Recovery', label: t.filterForensics },
    { key: 'VIP Retainer', label: t.filterRetainer },
  ];

  const filteredCapabilities = selectedCategory === 'All'
    ? CAPABILITIES
    : CAPABILITIES.filter((c) => c.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5" />;
      case 'Crosshair': return <Crosshair className="w-5 h-5" />;
      case 'Radar': return <Radar className="w-5 h-5" />;
      case 'Binary': return <Binary className="w-5 h-5" />;
      case 'Flame': return <Flame className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Crown': return <Crown className="w-5 h-5" />;
      default: return <Terminal className="w-5 h-5" />;
    }
  };

  const getThreatBadge = (level: Capability['threatLevel']) => {
    switch (level) {
      case 'SOVEREIGN':
        return (
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-glow/15 text-cyan-glow border border-cyan-glow/30 flex items-center gap-1">
            <Crown className="w-3 h-3" />
            {t.sovereignBadge}
          </span>
        );
      case 'MAXIMUM':
        return (
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-crimson-tactical/20 text-crimson-tactical border border-crimson-tactical/40 flex items-center gap-1">
            <AlertOctagon className="w-3 h-3" />
            {t.maxAttackBadge}
          </span>
        );
      case 'CRITICAL':
        return (
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3" />
            {t.criticalBadge}
          </span>
        );
      case 'HIGH':
      default:
        return (
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-tactical/15 text-emerald-tactical border border-emerald-tactical/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            {t.hardenedBadge}
          </span>
        );
    }
  };

  return (
    <section id="capabilities" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/25 text-cyan-glow text-xs font-mono tracking-widest uppercase mb-3">
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            {t.title} <span className="text-cyan-glow glow-text-cyan">{t.titleHighlight}</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base font-sans">
            {t.subtitle}
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-black/60 border border-slate-800 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  cyberAudio.playClick(1050);
                  setSelectedCategory(cat.key);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-200 ${
                  selectedCategory === cat.key
                    ? 'bg-cyan-glow text-black font-bold shadow-neon-cyan'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredCapabilities.map((item, index) => {
              const title = language === 'bn' ? item.titleBn : item.title;
              const tagline = language === 'bn' ? item.taglineBn : item.tagline;
              const description = language === 'bn' ? item.descriptionBn : item.description;
              const techniques = language === 'bn' ? item.techniquesBn : item.techniques;
              const deliverables = language === 'bn' ? item.deliverablesBn : item.deliverables;

              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={`glass-panel rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden border ${
                    item.accent === 'crimson'
                      ? 'border-crimson-tactical/20 hover:border-crimson-tactical/60 hover:shadow-neon-crimson'
                      : item.accent === 'emerald'
                      ? 'border-emerald-tactical/20 hover:border-emerald-tactical/60 hover:shadow-neon-emerald'
                      : 'border-cyan-glow/20 hover:border-cyan-glow/60 hover:shadow-neon-cyan'
                  }`}
                >
                  {/* Tactical Top Accent Corner */}
                  <div
                    className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity ${
                      item.accent === 'crimson'
                        ? 'bg-crimson-tactical'
                        : item.accent === 'emerald'
                        ? 'bg-emerald-tactical'
                        : 'bg-cyan-glow'
                    }`}
                  />

                  <div>
                    {/* Top Header: Icon & Threat Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                          item.accent === 'crimson'
                            ? 'border-crimson-tactical/30 bg-crimson-tactical/10 text-crimson-tactical'
                            : item.accent === 'emerald'
                            ? 'border-emerald-tactical/30 bg-emerald-tactical/10 text-emerald-tactical'
                            : 'border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow'
                        }`}
                      >
                        {getIcon(item.icon)}
                      </div>
                      {getThreatBadge(item.threatLevel)}
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-glow transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-glow/80 mt-1 mb-3">
                      {tagline}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed font-sans mb-5">
                      {description}
                    </p>

                    {/* Tactics / Vectors Chips */}
                    <div className="mb-5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2">
                        {t.targetVectors}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {techniques.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-black/60 border border-slate-800 text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="mb-6 pt-3 border-t border-slate-800/80">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2">
                        {t.deliverables}
                      </span>
                      <ul className="space-y-1.5">
                        {deliverables.map((del) => (
                          <li key={del} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-tactical shrink-0" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Select & Book Button */}
                  <button
                    onClick={() => {
                      cyberAudio.playAuthorize();
                      onSelectAndBook(item.id);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-black/80 hover:bg-cyan-glow hover:text-black border border-cyan-glow/30 hover:border-cyan-glow text-cyan-glow font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-sm group/btn"
                  >
                    <span>{t.selectAndBook}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
