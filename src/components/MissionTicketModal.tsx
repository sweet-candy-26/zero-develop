import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Copy, Check, X, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { BookingData } from './BookingEngine';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';

interface MissionTicketModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  ticket: {
    ticketId: string;
    bookingData: BookingData;
    timestamp: string;
    shaHash: string;
  } | null;
}

export const MissionTicketModal: React.FC<MissionTicketModalProps> = ({
  language,
  isOpen,
  onClose,
  ticket,
}) => {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[language].ticketModal;

  useEffect(() => {
    if (isOpen) {
      cyberAudio.playAuthorize();
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#00F0FF', '#00FF88', '#FF003C'],
        });
      } catch {
        // Fallback
      }
    }
  }, [isOpen]);

  if (!isOpen || !ticket) return null;

  const copyTicketCode = () => {
    cyberAudio.playClick(1200);
    const summary = `ZERO EXCEPTION // MISSION TICKET
TICKET ID: ${ticket.ticketId}
TIMESTAMP: ${ticket.timestamp}
SHA-256: ${ticket.shaHash}
PRIORITY: ${ticket.bookingData.priority}
VECTOR: ${ticket.bookingData.preferredChannel}
HANDLE: ${ticket.bookingData.contactHandle}
BRIEFING: ${ticket.bookingData.briefingDate} @ ${ticket.bookingData.briefingTime}`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl bg-[#070b12] border-2 border-cyan-glow/40 rounded-2xl shadow-[0_0_80px_rgba(0,240,255,0.25)] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 bg-black/80 border-b border-cyan-glow/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-tactical animate-ping" />
              <span className="font-mono text-xs font-bold text-cyan-glow uppercase tracking-wider">
                {t.dossierTitle}
              </span>
            </div>
            <button
              onClick={() => {
                cyberAudio.playClick();
                onClose();
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Ticket Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Top Badge Stamp */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-black/60 border border-slate-800">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                  {t.identifierLabel}
                </span>
                <div className="text-3xl font-display font-extrabold text-cyan-glow tracking-wider flex items-center gap-2">
                  <span>{ticket.ticketId}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-tactical/20 text-emerald-tactical border border-emerald-tactical/40 font-mono">
                    {t.verifiedBadge}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyTicketCode}
                  className="px-3.5 py-2 rounded-lg bg-cyan-glow/15 border border-cyan-glow/40 hover:bg-cyan-glow hover:text-black text-cyan-glow font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-neon-cyan"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-tactical" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                </button>
              </div>
            </div>

            {/* Mission Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 rounded-lg bg-black/40 border border-slate-800/80">
                <span className="text-slate-500 block uppercase">{t.priorityLabel}</span>
                <span className="text-emerald-tactical font-bold text-sm">
                  {ticket.bookingData.priority}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-slate-800/80">
                <span className="text-slate-500 block uppercase">{t.classificationLabel}</span>
                <span className="text-white font-bold text-sm">
                  {ticket.bookingData.targetType}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-slate-800/80">
                <span className="text-slate-500 block uppercase">{t.briefingLabel}</span>
                <span className="text-cyan-glow font-bold">
                  {ticket.bookingData.briefingDate} @ {ticket.bookingData.briefingTime}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-slate-800/80">
                <span className="text-slate-500 block uppercase">{t.commsLabel}</span>
                <span className="text-white font-bold">
                  [{ticket.bookingData.preferredChannel}] {ticket.bookingData.contactHandle}
                </span>
              </div>
            </div>

            {/* Cryptographic Proof Fingerprint */}
            <div className="p-3.5 rounded-xl bg-black/70 border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-2 text-slate-300 font-bold">
                <Lock className="w-3.5 h-3.5 text-cyan-glow" />
                <span>{t.cryptoProof}</span>
              </div>
              <div className="text-[10px] break-all text-slate-500 font-mono">
                SHA256: {ticket.shaHash}
              </div>
              <div className="text-[10px] text-emerald-tactical flex items-center gap-1.5 mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t.queueNotice}
              </div>
            </div>

            {/* Instructions */}
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              {t.instructions}
            </p>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 bg-black/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[11px] font-mono text-slate-500">
              {t.statusNotice}
            </span>
            <button
              onClick={() => {
                cyberAudio.playClick();
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2 rounded-lg bg-cyan-glow text-black font-mono font-bold text-xs uppercase tracking-wider shadow-neon-cyan hover:bg-white transition-all"
            >
              {t.returnBtn}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
