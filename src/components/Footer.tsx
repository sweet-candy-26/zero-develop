import React from 'react';
import { Shield, KeyRound, Radio, MessageSquare, Send, Mail, Terminal, ArrowUpRight } from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
  onOpenPGP: () => void;
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenPGP, onOpenTerminal }) => {
  const t = TRANSLATIONS[language].footer;

  return (
    <footer id="comms" className="border-t border-cyan-glow/15 bg-[#030407] relative overflow-hidden">
      {/* Background cyber accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-cyan-glow/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-black border border-cyan-glow/40 flex items-center justify-center shadow-neon-cyan">
                <Shield className="w-5 h-5 text-cyan-glow" />
              </div>
              <div>
                <span className="font-display font-extrabold text-lg text-white">
                  ZERO <span className="text-cyan-glow">EXCEPTION</span>
                </span>
                <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                  {t.tagline}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              {t.description}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-tactical">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>{t.statusReady}</span>
            </div>
          </div>

          {/* Encrypted Comms Vectors */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-glow font-bold">
              {t.channelsTitle}
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a
                  href="https://signal.org"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => cyberAudio.playClick(1100)}
                  className="flex items-center gap-2 text-slate-300 hover:text-cyan-glow transition-colors group"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-glow" />
                  <span>Signal: @zero-ops.01</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="https://telegram.org"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => cyberAudio.playClick(1100)}
                  className="flex items-center gap-2 text-slate-300 hover:text-cyan-glow transition-colors group"
                >
                  <Send className="w-3.5 h-3.5 text-cyan-glow" />
                  <span>Telegram: @ZeroExceptionOps</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:ops@zero-exception.sec"
                  onClick={() => cyberAudio.playClick(1100)}
                  className="flex items-center gap-2 text-slate-300 hover:text-cyan-glow transition-colors group"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-glow" />
                  <span>ops@zero-exception.sec</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Sovereign Security & Verification */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-glow font-bold">
              {t.enclaveTitle}
            </h4>
            <p className="text-xs text-slate-400 font-sans">
              {t.enclaveDesc}
            </p>
            <button
              onClick={() => {
                cyberAudio.playAuthorize();
                onOpenPGP();
              }}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black/80 border border-cyan-glow/40 hover:border-cyan-glow text-cyan-glow text-xs font-mono font-bold uppercase transition-all shadow-neon-cyan"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>{t.viewPgpBtn}</span>
            </button>
          </div>

          {/* Operational Terminal Quick Access */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-glow font-bold">
              {t.terminalTitle}
            </h4>
            <p className="text-xs text-slate-400 font-sans">
              {t.terminalDesc}
            </p>
            <button
              onClick={() => {
                cyberAudio.playClick(1000);
                onOpenTerminal();
              }}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-glow/50 text-slate-300 hover:text-white text-xs font-mono transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-glow" />
              <span>{t.launchShellBtn}</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright & legal compliance disclaimer */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} [ZERO EXCEPTION] {t.rights}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">{t.authorizedOnly}</span>
            <span>&bull;</span>
            <span className="text-slate-400">{t.nonDestructive}</span>
            <span>&bull;</span>
            <span className="text-slate-400">{t.compliant}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
