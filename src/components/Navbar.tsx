import React, { useState, useEffect } from 'react';
import { Shield, Lock, Terminal, Volume2, VolumeX, Menu, X, ArrowUpRight, Languages } from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  onOpenBooking,
  onOpenTerminal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    cyberAudio.enabled = next;
    if (next) cyberAudio.playClick(1000);
  };

  const toggleLanguage = () => {
    const nextLang: Language = language === 'en' ? 'bn' : 'en';
    cyberAudio.playAuthorize();
    onLanguageChange(nextLang);
  };

  const navLinks = [
    { label: t.capabilities, href: '#capabilities' },
    { label: t.terminal, href: '#terminal' },
    { label: t.tiers, href: '#tiers' },
    { label: t.booking, href: '#booking' },
    { label: t.comms, href: '#comms' },
  ];

  const handleNavClick = (href: string) => {
    cyberAudio.playClick(900);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#040508]/85 backdrop-blur-xl border-b border-cyan-glow/15 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={() => cyberAudio.playClick(1100)}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-lg bg-black/60 border border-cyan-glow/40 flex items-center justify-center transition-all duration-300 group-hover:border-cyan-glow group-hover:shadow-neon-cyan">
              <Shield className="w-5 h-5 text-cyan-glow transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 bg-cyan-glow" />
              <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-cyan-glow" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-wider text-white flex items-center gap-1.5">
                ZERO <span className="text-cyan-glow glow-text-cyan">EXCEPTION</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase -mt-0.5">
                Offensive Ops &bull; Defense
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-black/40 border border-slate-800/80 rounded-full px-3 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-1 text-xs font-mono text-slate-300 hover:text-cyan-glow transition-colors rounded-full hover:bg-cyan-glow/10 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* High-Tech Language Switcher (EN | বাংলা) */}
            <button
              onClick={toggleLanguage}
              title={language === 'en' ? 'বাংলা ভাষায় অনুবাদ করুন' : 'Switch to English'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 border border-cyan-glow/40 hover:border-cyan-glow text-xs font-mono text-cyan-glow transition-all shadow-neon-cyan group"
            >
              <Languages className="w-3.5 h-3.5 text-cyan-glow transition-transform group-hover:rotate-12" />
              <div className="flex items-center text-[11px] font-bold">
                <span className={language === 'en' ? 'text-cyan-glow' : 'text-slate-500'}>EN</span>
                <span className="mx-1 text-slate-600">/</span>
                <span className={language === 'bn' ? 'text-emerald-tactical font-extrabold' : 'text-slate-500'}>
                  বাংলা
                </span>
              </div>
            </button>

            {/* Live System Encrypted Badge */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-tactical/10 border border-emerald-tactical/25 text-emerald-tactical text-[11px] font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-tactical opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-tactical"></span>
              </span>
              <span className="font-semibold tracking-wider">{t.systemEncrypted}</span>
            </div>

            {/* Quick Terminal Trigger Button */}
            <button
              onClick={() => {
                cyberAudio.playClick(1000);
                onOpenTerminal();
              }}
              title="Toggle Live Hacker Terminal"
              className="p-2 rounded-lg bg-black/50 border border-slate-800 hover:border-cyan-glow/50 text-slate-400 hover:text-cyan-glow transition-all"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={soundEnabled ? 'Mute Cyber Audio' : 'Enable Cyber Audio'}
              className="p-2 rounded-lg bg-black/50 border border-slate-800 hover:border-cyan-glow/50 text-slate-400 hover:text-cyan-glow transition-all"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-cyan-glow" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500" />
              )}
            </button>

            {/* Book Operation CTA */}
            <button
              onClick={() => {
                cyberAudio.playAuthorize();
                onOpenBooking();
              }}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-glow/20 via-cyan-glow/10 to-transparent border border-cyan-glow/60 text-cyan-glow hover:bg-cyan-glow hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 shadow-neon-cyan group whitespace-nowrap shrink-0"
            >
              <Lock className="w-3 h-3 text-cyan-glow group-hover:text-black transition-colors" />
              <span>{t.bookOperation}</span>
              <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                cyberAudio.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="xl:hidden p-2 rounded-lg bg-black/60 border border-slate-800 text-slate-300 hover:text-cyan-glow"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden mt-3 px-4 pb-6 pt-2 bg-[#06090e]/95 backdrop-blur-2xl border-b border-cyan-glow/20">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono text-slate-400">STATUS:</span>
              <span className="text-xs font-mono text-emerald-tactical flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-tactical animate-pulse" />
                {t.defensePosture}
              </span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="py-2.5 px-3 rounded-lg font-mono text-sm text-slate-300 hover:bg-cyan-glow/10 hover:text-cyan-glow transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="py-2 flex items-center justify-between border-t border-slate-800/80">
              <span className="text-xs font-mono text-slate-400">LANGUAGE / ভাষা:</span>
              <button
                onClick={toggleLanguage}
                className="px-3 py-1.5 rounded-lg bg-cyan-glow/20 border border-cyan-glow text-cyan-glow text-xs font-mono font-bold"
              >
                {language === 'en' ? 'বাংলা সংস্করণ চালু করুন' : 'Switch to English'}
              </button>
            </div>

            <button
              onClick={() => {
                cyberAudio.playAuthorize();
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="mt-2 w-full py-3 rounded-lg bg-cyan-glow text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-neon-cyan"
            >
              <Lock className="w-4 h-4" />
              {t.bookOperation}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
