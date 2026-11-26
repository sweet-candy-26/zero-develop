import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Copy, Check, X } from 'lucide-react';
import { cyberAudio } from '../utils/audio';

interface PGPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PGP_KEY_BLOCK = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Version: OpenPGP v4.19 / Zero Exception Sovereign C2
Comment: https://zero-exception.ops/pgp

mQGNBF4x9zQBDADQvM2kY4Qx8K1fJ8w9L2p5N7r3T1v4X6z8B0d2F4h6J8l0N2p4
R6t8V0x2Z4b6D8f0H2j4L6n8P0r2T4v6X8z0B2d4F6h8J0l2N4p6R8t0V2x4Z6b8
D0f2H4j6L8n0P2r4T6v8X0z2B4d6F8h0J2l4N6p8R0t2V4x6Z8b0D2f4H6j8L0n2
P4r6T8v0X2z4B6d8F0h2J4l6N8p0R2t4V6x8Z0b2D4f6H8j0L2n4P6r8T0v2X4z6
B8d0F2h4J6l8N0p2R4t6V8x0Z2b4D6f8H0j2L4n6P8r0T2v4X6z8B0d2F4h6J8l0
N2p4R6t8V0x2Z4b6D8f0H2j4L6n8P0r2T4v6X8z0B2d4F6h8J0l2N4p6R8t0V2x4
Z6b8D0f2H4j6L8n0P2r4T6v8X0z2B4d6F8h0J2l4N6p8R0t2V4x6Z8b0D2f4H6j8
=0X99
-----END PGP PUBLIC KEY BLOCK-----`;

export const PGPModal: React.FC<PGPModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copyKey = () => {
    cyberAudio.playClick(1200);
    navigator.clipboard.writeText(PGP_KEY_BLOCK);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-xl bg-[#070b12] border border-cyan-glow/30 rounded-2xl shadow-[0_0_60px_rgba(0,240,255,0.2)] overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-black/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-cyan-glow" />
              <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                MASTER PGP PUBLIC KEY // 4096R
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

          <div className="p-6 space-y-4">
            {/* Fingerprint */}
            <div className="p-3 rounded-lg bg-black/60 border border-slate-800 font-mono text-xs">
              <span className="text-slate-500 block text-[10px] uppercase">KEY FINGERPRINT:</span>
              <span className="text-cyan-glow font-bold break-all">
                3F8A 992B C41E 7D02 559A FF01 0492 88AA DE90 0X42
              </span>
            </div>

            {/* Armored block */}
            <div className="relative">
              <pre className="p-4 rounded-xl bg-black/90 border border-slate-800 font-mono text-[11px] text-slate-300 overflow-x-auto select-all leading-snug">
                {PGP_KEY_BLOCK}
              </pre>
              <button
                onClick={copyKey}
                className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-cyan-glow/15 border border-cyan-glow/40 hover:bg-cyan-glow hover:text-black text-cyan-glow font-mono text-[11px] font-bold flex items-center gap-1.5 transition-all shadow-neon-cyan"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-tactical" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'KEY COPIED' : 'COPY PGP'}</span>
              </button>
            </div>

            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Use this key to encrypt all email comms sent to <span className="text-cyan-glow font-mono">ops@zero-exception.sec</span>.
            </p>
          </div>

          <div className="px-6 py-3 bg-black/60 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => {
                cyberAudio.playClick();
                onClose();
              }}
              className="px-5 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-glow/50 text-slate-300 font-mono text-xs font-bold transition-all"
            >
              Close Enclave
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
