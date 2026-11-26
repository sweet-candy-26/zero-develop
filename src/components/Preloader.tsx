import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Terminal, Cpu } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'INITIALIZING QUANTUM CRYPTOGRAPHIC PROTOCOL [AES-256-GCM]...',
  'RESOLVING AIR-GAPPED ANONYMOUS PROXY RELAYS...',
  'VALIDATING HARDWARE TOKEN & BIOMETRIC ATTESTATION...',
  'MOUNTING C2 THREAT MITIGATION ENCLAVE...',
  'CONNECTION VERIFIED: SECURITY CLEARANCE [SOVEREIGN VIP] GRANTED',
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1600; // 1.6 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      const nextLog = Math.min(
        BOOT_LOGS.length - 1,
        Math.floor((pct / 100) * BOOT_LOGS.length)
      );
      setLogIndex(nextLog);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 250);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040508] text-white overflow-hidden"
      >
        {/* Subtle grid background */}
        <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
        
        {/* Glowing radial flare */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-cyan-glow/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-md px-6 flex flex-col items-center">
          {/* Hexagonal Shield Logo with Pulse */}
          <div className="relative mb-8">
            <div className="w-20 h-20 rounded-2xl border border-cyan-glow/30 bg-black/60 backdrop-blur-md flex items-center justify-center shadow-neon-cyan relative group">
              <Shield className="w-10 h-10 text-cyan-glow animate-pulse" />
              
              {/* Corner brackets */}
              <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-glow" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-glow" />
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-crimson-tactical" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-crimson-tactical" />
            </div>
            
            {/* Rotating radar aura */}
            <div className="absolute -inset-3 rounded-full border border-dashed border-cyan-glow/20 animate-spin" style={{ animationDuration: '8s' }} />
          </div>

          {/* Brand Name */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 text-cyan-glow text-xs font-mono tracking-widest uppercase mb-2">
              <Lock className="w-3 h-3" />
              <span>MILITARY-GRADE AIR-GAP ACTIVE</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold tracking-wider text-white">
              [ZERO <span className="text-cyan-glow glow-text-cyan">EXCEPTION</span>]
            </h1>
            <p className="text-xs font-mono text-slate-400 tracking-wider mt-1">
              ESTABLISHING ENCRYPTED CONNECTION...
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-900/80 border border-slate-800 rounded-full h-2 p-0.5 overflow-hidden mb-3 relative">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-glow via-emerald-tactical to-cyan-glow rounded-full shadow-[0_0_15px_#00F0FF]"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>

          {/* Stats Bar */}
          <div className="w-full flex justify-between items-center text-xs font-mono text-slate-400 mb-6">
            <span className="flex items-center gap-1.5 text-cyan-glow">
              <Cpu className="w-3.5 h-3.5 animate-pulse" />
              SYNCHRONIZING
            </span>
            <span className="text-slate-200 font-bold">{progress}%</span>
          </div>

          {/* Boot telemetry log ticker */}
          <div className="w-full p-2.5 rounded bg-black/60 border border-slate-800/80 font-mono text-[11px] text-slate-300 flex items-center gap-2 min-h-[38px]">
            <Terminal className="w-3.5 h-3.5 text-cyan-glow shrink-0" />
            <span className="truncate text-slate-400">
              <span className="text-cyan-glow">&gt;</span> {BOOT_LOGS[logIndex]}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
