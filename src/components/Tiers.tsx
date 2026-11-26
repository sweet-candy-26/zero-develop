import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Lock, Crown, Check, ArrowRight, Clock, UserCheck, Target } from 'lucide-react';
import { TIERS } from '../data/tiers';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface TiersProps {
  language: Language;
  onSelectTier: (tierId: string) => void;
}

export const Tiers: React.FC<TiersProps> = ({ language, onSelectTier }) => {
  const t = TRANSLATIONS[language].tiers;

  return (
    <section id="tiers" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/25 text-cyan-glow text-xs font-mono tracking-widest uppercase mb-3">
            <Lock className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            {t.title} <span className="text-cyan-glow glow-text-cyan">{t.titleHighlight}</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base font-sans">
            {t.subtitle}
          </p>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier, idx) => {
            const isBlackOps = tier.id === 'black-ops-tier';
            const isTactical = tier.id === 'tactical-tier';

            const name = language === 'bn' ? tier.nameBn : tier.name;
            const tagline = language === 'bn' ? tier.taglineBn : tier.tagline;
            const billingPeriod = language === 'bn' ? tier.billingPeriodBn : tier.billingPeriod;
            const badge = language === 'bn' ? tier.badgeBn : tier.badge;
            const features = language === 'bn' ? tier.featuresBn : tier.features;
            const specs = {
              responseTime: language === 'bn' ? tier.specs.responseTimeBn : tier.specs.responseTime,
              clearance: language === 'bn' ? tier.specs.clearanceBn : tier.specs.clearance,
              scope: language === 'bn' ? tier.specs.scopeBn : tier.specs.scope,
              leadSpecialist: language === 'bn' ? tier.specs.leadSpecialistBn : tier.specs.leadSpecialist,
            };

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                  isBlackOps
                    ? 'glass-panel border-2 border-crimson-tactical/60 shadow-[0_0_40px_rgba(255,0,60,0.25)] lg:-translate-y-2'
                    : isTactical
                    ? 'glass-panel border border-emerald-tactical/50 shadow-[0_0_30px_rgba(0,255,136,0.15)]'
                    : 'glass-panel border border-cyan-glow/25'
                }`}
              >
                {/* Glowing banner for Black Ops or Tactical */}
                {badge && (
                  <div
                    className={`w-full py-1.5 px-4 text-center font-mono text-xs font-extrabold tracking-widest uppercase flex items-center justify-center gap-1.5 ${
                      isBlackOps
                        ? 'bg-gradient-to-r from-crimson-tactical via-crimson-glow to-crimson-tactical text-white'
                        : 'bg-emerald-tactical text-black'
                    }`}
                  >
                    {isBlackOps ? <Crown className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
                    <span>{badge}</span>
                  </div>
                )}

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header: Name & Code */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono tracking-widest text-slate-400">
                        {tier.code}
                      </span>
                    </div>

                    <h3 className="text-2xl font-display font-extrabold text-white">
                      {name}
                    </h3>
                    <p className="text-xs text-slate-300 font-sans mt-2 min-h-[36px]">
                      {tagline}
                    </p>

                    {/* Price Block */}
                    <div className="mt-6 mb-6 pb-6 border-b border-slate-800">
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`text-4xl font-display font-extrabold tracking-tight ${
                            isBlackOps
                              ? 'text-crimson-glow'
                              : isTactical
                              ? 'text-emerald-tactical'
                              : 'text-cyan-glow'
                          }`}
                        >
                          {tier.price}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          / {billingPeriod}
                        </span>
                      </div>
                    </div>

                    {/* Specs Telemetry Matrix */}
                    <div className="mb-6 p-3 rounded-xl bg-black/60 border border-slate-800/80 space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <Clock className="w-3.5 h-3.5 text-cyan-glow" />
                          {t.responseTime}
                        </span>
                        <span className="font-bold text-white">{specs.responseTime}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-tactical" />
                          {t.clearance}
                        </span>
                        <span className="font-bold text-cyan-glow">{specs.clearance}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <Target className="w-3.5 h-3.5 text-crimson-tactical" />
                          {t.targetScope}
                        </span>
                        <span className="font-bold text-white truncate max-w-[170px]" title={specs.scope}>
                          {specs.scope}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <UserCheck className="w-3.5 h-3.5 text-cyan-glow" />
                          {t.leadSpecialist}
                        </span>
                        <span className="font-bold text-slate-200">{specs.leadSpecialist}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3 mb-8">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500 block">
                        {t.includedEngagements}
                      </span>
                      {features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isBlackOps
                                ? 'text-crimson-tactical'
                                : isTactical
                                ? 'text-emerald-tactical'
                                : 'text-cyan-glow'
                            }`}
                          />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tier Action CTA */}
                  <button
                    onClick={() => {
                      cyberAudio.playAuthorize();
                      onSelectTier(tier.id);
                    }}
                    className={`w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-md group ${
                      isBlackOps
                        ? 'bg-crimson-tactical hover:bg-crimson-glow text-white shadow-neon-crimson'
                        : isTactical
                        ? 'bg-emerald-tactical hover:bg-emerald-glow text-black shadow-neon-emerald'
                        : 'bg-cyan-glow hover:bg-white text-black shadow-neon-cyan'
                    }`}
                  >
                    <span>{t.initTier} {name}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
