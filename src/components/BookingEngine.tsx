import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Check, ArrowRight, ArrowLeft, Calendar as CalendarIcon, 
  Clock, AlertTriangle, Send, Lock, Radio, KeyRound, Sparkles, Globe, Zap, Timer
} from 'lucide-react';
import { CAPABILITIES } from '../data/capabilities';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';
import { formatTo12Hour, HOURS_12, MINUTES_12 } from '../utils/time';

export interface BookingData {
  selectedServices: string[];
  priority: 'STANDARD' | 'HIGH' | 'EMERGENCY_24H';
  targetType: 'WEB' | 'MOBILE' | 'NETWORK' | 'ENTERPRISE' | 'PERSONAL_VIP';
  scopeBrief: string;
  briefingDate: string;
  briefingTime: string;
  briefingDuration: '30m' | '45m' | '90m';
  timezoneMode: 'LOCAL' | 'UTC';
  clientAlias: string;
  preferredChannel: 'SIGNAL' | 'TELEGRAM' | 'DISCORD' | 'PGP_EMAIL';
  contactHandle: string;
  additionalNotes: string;
}

interface BookingEngineProps {
  language: Language;
  initialServiceId?: string | null;
  onBookingSubmitted: (ticket: {
    ticketId: string;
    bookingData: BookingData;
    timestamp: string;
    shaHash: string;
  }) => void;
}

export const BookingEngine: React.FC<BookingEngineProps> = ({
  language,
  initialServiceId,
  onBookingSubmitted,
}) => {
  const [step, setStep] = useState<number>(1);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customTimeInput, setCustomTimeInput] = useState<string>('');
  const [customHour, setCustomHour] = useState<string>('04');
  const [customMinute, setCustomMinute] = useState<string>('45');
  const [customPeriod, setCustomPeriod] = useState<'AM' | 'PM'>('PM');
  const [activeTimePeriod, setActiveTimePeriod] = useState<'ALL' | 'MORNING' | 'AFTERNOON' | 'NIGHT'>('ALL');

  const t = TRANSLATIONS[language].booking;

  // Auto-detect client timezone
  const detectedTimezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka';
    } catch {
      return 'Asia/Dhaka';
    }
  }, []);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const tomorrowStr = useMemo(() => new Date(Date.now() + 86400000).toISOString().split('T')[0], []);
  const in2DaysStr = useMemo(() => new Date(Date.now() + 172800000).toISOString().split('T')[0], []);

  const [data, setData] = useState<BookingData>({
    selectedServices: initialServiceId ? [initialServiceId] : ['web-app-pentest'],
    priority: 'HIGH',
    targetType: 'WEB',
    scopeBrief: '',
    briefingDate: tomorrowStr,
    briefingTime: '02:00 PM (Operations Debrief)',
    briefingDuration: '45m',
    timezoneMode: 'LOCAL',
    clientAlias: '',
    preferredChannel: 'SIGNAL',
    contactHandle: '',
    additionalNotes: '',
  });

  // Keep in sync if pre-selected externally
  useEffect(() => {
    if (initialServiceId && !data.selectedServices.includes(initialServiceId)) {
      setData((prev) => ({
        ...prev,
        selectedServices: [...prev.selectedServices, initialServiceId],
      }));
    }
  }, [initialServiceId]);

  const toggleService = (id: string) => {
    cyberAudio.playClick(1000);
    setData((prev) => {
      const exists = prev.selectedServices.includes(id);
      if (exists) {
        if (prev.selectedServices.length === 1) return prev; // Keep at least one
        return { ...prev, selectedServices: prev.selectedServices.filter((s) => s !== id) };
      }
      return { ...prev, selectedServices: [...prev.selectedServices, id] };
    });
  };

  const handleNext = () => {
    setValidationError(null);
    cyberAudio.playClick(1200);
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleBack = () => {
    setValidationError(null);
    cyberAudio.playClick(800);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (step < 4) {
      handleNext();
      return;
    }

    if (!data.contactHandle.trim()) {
      cyberAudio.playAlert();
      setValidationError(t.validationHandle);
      return;
    }
    setValidationError(null);
    setIsSubmitting(true);

    cyberAudio.playAuthorize();

    // Generate random realistic Ticket ID and SHA-256 fingerprint simulation
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    const suffix = ['X', 'VIP', 'ALPHA', 'OMEGA'][Math.floor(Math.random() * 4)];
    const ticketId = `OP-${randomHex}-${suffix}`;
    const timestamp = new Date().toISOString();
    const shaHash = Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');

    onBookingSubmitted({
      ticketId,
      bookingData: data,
      timestamp,
      shaHash,
    });

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1500);
  };

  const stepsLabel = [
    { num: 1, label: language === 'bn' ? 'অপারেশন' : 'Operation' },
    { num: 2, label: language === 'bn' ? 'স্কোপ' : 'Scope' },
    { num: 3, label: language === 'bn' ? 'সময়সূচী' : 'Briefing' },
    { num: 4, label: language === 'bn' ? 'যোগাযোগ' : 'Comms' },
  ];

  // Tactical Time Slots with Categorization
  const timeSlots = useMemo(() => [
    {
      id: 'asap-emergency',
      period: 'ASAP',
      label: t.asapSlot,
      badge: t.asapBadge,
      isEmergency: true,
      utcEquiv: 'Immediate Dispatch Window',
    },
    {
      id: 'm-1',
      period: 'MORNING',
      label: '09:30 AM (Morning Triage)',
      badge: language === 'bn' ? 'সকাল' : 'Morning',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '03:30 UTC',
    },
    {
      id: 'm-2',
      period: 'MORNING',
      label: '11:00 AM (Pre-Noon Sync)',
      badge: language === 'bn' ? 'সকাল' : 'Morning',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '05:00 UTC',
    },
    {
      id: 'a-1',
      period: 'AFTERNOON',
      label: '02:00 PM (Operations Debrief)',
      badge: language === 'bn' ? 'জনপ্রিয়' : 'Popular',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '08:00 UTC',
    },
    {
      id: 'a-2',
      period: 'AFTERNOON',
      label: '03:30 PM (Technical Audit Review)',
      badge: language === 'bn' ? 'দুপুর' : 'Afternoon',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '09:30 UTC',
    },
    {
      id: 'a-3',
      period: 'AFTERNOON',
      label: '05:00 PM (Adversary Emulation Sync)',
      badge: language === 'bn' ? 'বিকাল' : 'Afternoon',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '11:00 UTC',
    },
    {
      id: 'n-1',
      period: 'NIGHT',
      label: '07:30 PM (Executive Security Brief)',
      badge: language === 'bn' ? 'প্রাইম ভিআইপি' : 'Prime VIP',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '13:30 UTC',
    },
    {
      id: 'n-2',
      period: 'NIGHT',
      label: '09:30 PM (Night Ops Air-Gap)',
      badge: language === 'bn' ? 'নাইট অপস' : 'Night Ops',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '15:30 UTC',
    },
    {
      id: 'n-3',
      period: 'NIGHT',
      label: '11:00 PM (Late Night Deep-Dive)',
      badge: language === 'bn' ? 'নাইট অপস' : 'Night Ops',
      utcEquiv: data.timezoneMode === 'LOCAL' ? 'Local Time' : '17:00 UTC',
    },
  ], [data.timezoneMode, language, t.asapBadge, t.asapSlot]);

  const filteredSlots = useMemo(() => {
    if (activeTimePeriod === 'ALL') return timeSlots;
    return timeSlots.filter((s) => s.period === 'ASAP' || s.period === activeTimePeriod);
  }, [activeTimePeriod, timeSlots]);

  return (
    <section id="booking" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/25 text-cyan-glow text-xs font-mono tracking-widest uppercase mb-3">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            {t.title} <span className="text-cyan-glow glow-text-cyan">{t.titleHighlight}</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base font-sans">
            {t.subtitle}
          </p>

          {/* Stepper Status Indicators */}
          <div className="mt-8 w-full max-w-2xl flex items-center justify-between relative px-4">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
            <div
              className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-cyan-glow to-emerald-tactical -translate-y-1/2 z-0 transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />

            {stepsLabel.map((s) => (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                    step >= s.num
                      ? 'bg-cyan-glow text-black shadow-neon-cyan'
                      : 'bg-black border border-slate-700 text-slate-400'
                  }`}
                >
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className="text-[11px] font-mono mt-1 text-slate-400 hidden sm:block">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Interactive Booking Card */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-cyan-glow/20 shadow-[0_20px_60px_rgba(0,0,0,0.85)] relative">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* STEP 1: Select Operation / Capabilities */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <Shield className="w-5 h-5 text-cyan-glow" />
                      {t.step1Title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {t.step1Desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-2">
                    {CAPABILITIES.map((cap) => {
                      const isSelected = data.selectedServices.includes(cap.id);
                      const title = language === 'bn' ? cap.titleBn : cap.title;
                      const tagline = language === 'bn' ? cap.taglineBn : cap.tagline;

                      return (
                        <div
                          key={cap.id}
                          onClick={() => toggleService(cap.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-3 select-none ${
                            isSelected
                              ? 'bg-cyan-glow/10 border-cyan-glow shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                              : 'bg-black/50 border-slate-800 hover:border-slate-700 text-slate-300'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isSelected
                                ? 'bg-cyan-glow border-cyan-glow text-black'
                                : 'border-slate-700 bg-black/40'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white font-mono">{title}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{tagline}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Priority & Scope */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                      {t.step2Title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {t.step2Desc}
                    </p>
                  </div>

                  {/* Priority Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      {t.priorityLabel}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          key: 'STANDARD',
                          label: t.priorityStandard,
                          desc: t.priorityStandardDesc,
                          border: 'border-slate-700',
                          active: 'border-cyan-glow bg-cyan-glow/10 text-cyan-glow',
                        },
                        {
                          key: 'HIGH',
                          label: t.priorityHigh,
                          desc: t.priorityHighDesc,
                          border: 'border-slate-700',
                          active: 'border-emerald-tactical bg-emerald-tactical/10 text-emerald-tactical',
                        },
                        {
                          key: 'EMERGENCY_24H',
                          label: t.priorityEmergency,
                          desc: t.priorityEmergencyDesc,
                          border: 'border-slate-700',
                          active: 'border-crimson-tactical bg-crimson-tactical/15 text-crimson-glow shadow-neon-crimson',
                        },
                      ].map((item) => (
                        <div
                          key={item.key}
                          onClick={() => {
                            cyberAudio.playClick(1100);
                            setData({ ...data, priority: item.key as BookingData['priority'] });
                          }}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                            data.priority === item.key ? item.active : 'bg-black/40 ' + item.border
                          }`}
                        >
                          <div className="font-mono text-xs font-bold">{item.label}</div>
                          <div className="text-[11px] text-slate-400 mt-1">{item.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Target Type */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      {t.targetClassLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {[
                        { key: 'WEB', label: language === 'bn' ? 'ওয়েব / এপিআই' : 'Web / API' },
                        { key: 'MOBILE', label: language === 'bn' ? 'মোবাইল অ্যাপ' : 'iOS / Android' },
                        { key: 'NETWORK', label: language === 'bn' ? 'ক্লাউড নেটওয়ার্ক' : 'Cloud / Network' },
                        { key: 'ENTERPRISE', label: language === 'bn' ? 'ফুল এন্টারপ্রাইজ' : 'Full Enterprise' },
                        { key: 'PERSONAL_VIP', label: language === 'bn' ? 'ভিআইপি এক্সিকিউটিভ' : 'VIP Executive' },
                      ].map((tItem) => (
                        <button
                          type="button"
                          key={tItem.key}
                          onClick={() => {
                            cyberAudio.playClick(1000);
                            setData({ ...data, targetType: tItem.key as BookingData['targetType'] });
                          }}
                          className={`py-2 px-3 rounded-lg text-xs font-mono tracking-wider border transition-all ${
                            data.targetType === tItem.key
                              ? 'bg-cyan-glow text-black font-bold border-cyan-glow shadow-neon-cyan'
                              : 'bg-black/40 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {tItem.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brief textarea */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      {t.scopeBriefLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={data.scopeBrief}
                      onChange={(e) => setData({ ...data, scopeBrief: e.target.value })}
                      placeholder={t.scopeBriefPlaceholder}
                      className="w-full rounded-xl bg-black/60 border border-slate-800 p-3 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-glow font-mono"
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Upgraded Tactical Schedule & Precise Timing Engine */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-emerald-tactical" />
                        {t.step3Title}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        {t.step3Desc}
                      </p>
                    </div>

                    {/* Timezone Switcher Pill */}
                    <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/70 border border-slate-800 text-xs font-mono">
                      <Globe className="w-3.5 h-3.5 text-cyan-glow ml-1" />
                      <button
                        type="button"
                        onClick={() => {
                          cyberAudio.playClick(900);
                          setData({ ...data, timezoneMode: 'LOCAL' });
                        }}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          data.timezoneMode === 'LOCAL'
                            ? 'bg-cyan-glow text-black font-bold shadow-neon-cyan'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {detectedTimezone} (Local)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          cyberAudio.playClick(900);
                          setData({ ...data, timezoneMode: 'UTC' });
                        }}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          data.timezoneMode === 'UTC'
                            ? 'bg-cyan-glow text-black font-bold shadow-neon-cyan'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        UTC / Zulu
                      </button>
                    </div>
                  </div>

                  {/* Duration Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <Timer className="w-3.5 h-3.5 text-cyan-glow" />
                      <span>{t.durationLabel}</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { key: '30m', label: t.duration30 },
                        { key: '45m', label: t.duration45, recommended: true },
                        { key: '90m', label: t.duration90 },
                      ].map((dur) => (
                        <button
                          type="button"
                          key={dur.key}
                          onClick={() => {
                            cyberAudio.playClick(1000);
                            setData({ ...data, briefingDuration: dur.key as BookingData['briefingDuration'] });
                          }}
                          className={`py-2.5 px-3 rounded-xl text-xs font-mono border text-left flex items-center justify-between transition-all ${
                            data.briefingDuration === dur.key
                              ? 'bg-emerald-tactical/15 border-emerald-tactical text-emerald-tactical font-bold shadow-neon-emerald'
                              : 'bg-black/50 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span>{dur.label}</span>
                          {dur.recommended && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-tactical/20 text-emerald-tactical border border-emerald-tactical/40">
                              VIP
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date Picker with Quick Date Presets */}
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                        {t.dateLabel}
                      </label>
                      {/* Quick Date Presets */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            cyberAudio.playClick(900);
                            setData({ ...data, briefingDate: todayStr });
                          }}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-all ${
                            data.briefingDate === todayStr
                              ? 'bg-cyan-glow text-black font-bold border-cyan-glow'
                              : 'bg-black/50 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {t.todayBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            cyberAudio.playClick(900);
                            setData({ ...data, briefingDate: tomorrowStr });
                          }}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-all ${
                            data.briefingDate === tomorrowStr
                              ? 'bg-cyan-glow text-black font-bold border-cyan-glow'
                              : 'bg-black/50 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {t.tomorrowBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            cyberAudio.playClick(900);
                            setData({ ...data, briefingDate: in2DaysStr });
                          }}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-all ${
                            data.briefingDate === in2DaysStr
                              ? 'bg-cyan-glow text-black font-bold border-cyan-glow'
                              : 'bg-black/50 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {t.in2DaysBtn}
                        </button>
                      </div>
                    </div>

                    <input
                      type="date"
                      min={todayStr}
                      value={data.briefingDate}
                      onChange={(e) => setData({ ...data, briefingDate: e.target.value })}
                      className="w-full rounded-xl bg-black/60 border border-slate-800 p-3 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-glow font-mono"
                    />
                    <p className="text-[11px] font-mono text-slate-500">
                      {t.dateHint}
                    </p>
                  </div>

                  {/* Time Window Slots with Period Filter Tabs */}
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-cyan-glow" />
                        <span>{t.timeSlotsLabel}</span>
                      </label>

                      {/* Period Filter Tabs */}
                      <div className="flex items-center gap-1 bg-black/60 p-1 rounded-xl border border-slate-800 text-[11px] font-mono">
                        {(['ALL', 'MORNING', 'AFTERNOON', 'NIGHT'] as const).map((p) => (
                          <button
                            type="button"
                            key={p}
                            onClick={() => {
                              cyberAudio.playClick(850);
                              setActiveTimePeriod(p);
                            }}
                            className={`px-2 py-0.5 rounded-lg transition-all ${
                              activeTimePeriod === p
                                ? 'bg-slate-700 text-cyan-glow font-bold'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {p === 'ALL'
                              ? (language === 'bn' ? 'সকল' : 'All')
                              : p === 'MORNING'
                              ? (language === 'bn' ? 'সকাল' : 'Morning')
                              : p === 'AFTERNOON'
                              ? (language === 'bn' ? 'বিকাল' : 'Afternoon')
                              : (language === 'bn' ? 'রাত' : 'Night')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Slots Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[290px] overflow-y-auto pr-1">
                      {filteredSlots.map((slot) => {
                        const isSelected = data.briefingTime === slot.label;
                        return (
                          <div
                            key={slot.id}
                            onClick={() => {
                              cyberAudio.playClick(1050);
                              setData({ ...data, briefingTime: slot.label });
                            }}
                            className={`p-3 rounded-xl border text-xs font-mono cursor-pointer flex flex-col justify-between transition-all select-none ${
                              slot.isEmergency
                                ? isSelected
                                  ? 'bg-crimson-tactical/25 border-crimson-tactical text-crimson-glow shadow-neon-crimson sm:col-span-2'
                                  : 'bg-black/60 border-crimson-tactical/40 hover:border-crimson-tactical text-crimson-tactical sm:col-span-2'
                                : isSelected
                                ? 'bg-cyan-glow/15 border-cyan-glow text-cyan-glow font-bold shadow-neon-cyan'
                                : 'bg-black/40 border-slate-800 hover:border-slate-700 text-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-2 font-bold">
                                {slot.isEmergency ? <Zap className="w-3.5 h-3.5 text-crimson-tactical animate-pulse" /> : <Clock className="w-3.5 h-3.5 text-cyan-glow" />}
                                <span>{slot.label}</span>
                              </span>
                              {isSelected ? (
                                <Check className={`w-4 h-4 shrink-0 ${slot.isEmergency ? 'text-crimson-tactical' : 'text-cyan-glow'}`} />
                              ) : (
                                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                                  slot.isEmergency
                                    ? 'bg-crimson-tactical/20 text-crimson-tactical border-crimson-tactical/40'
                                    : 'bg-black/60 text-slate-500 border-slate-800'
                                }`}>
                                  {slot.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                              <span>{data.timezoneMode === 'LOCAL' ? `${detectedTimezone}` : 'UTC Synchronized'}</span>
                              <span>{data.briefingDuration} Duration</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Dedicated 12-Hour Time System (AM / PM) */}
                    <div className="p-3.5 rounded-xl bg-black/70 border border-slate-800 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <label className="text-xs font-mono text-cyan-glow font-bold flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{t.customTimeLabel}</span>
                        </label>
                        <span className="text-[11px] font-mono text-slate-500">
                          {language === 'bn' ? '১২ ঘণ্টার ঘড়ি (AM / PM)' : '12-Hour Clock Standard'}
                        </span>
                      </div>

                      {/* 12-Hour Interactive Selectors */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                        {/* Hour & Minute quick buttons */}
                        <div className="flex items-center gap-2 sm:col-span-2">
                          {/* Hour selector */}
                          <div className="flex-1 flex items-center gap-1.5 bg-black/90 border border-slate-800 rounded-lg p-1.5">
                            <span className="text-slate-500 text-[10px] pl-1">HR:</span>
                            <select
                              value={customHour}
                              onChange={(e) => {
                                const h = e.target.value;
                                setCustomHour(h);
                                const new12 = `${h}:${customMinute} ${customPeriod}`;
                                setCustomTimeInput(new12);
                                setData({
                                  ...data,
                                  briefingTime: `${new12} (${data.timezoneMode === 'LOCAL' ? detectedTimezone : 'UTC'})`,
                                });
                              }}
                              className="bg-transparent text-white font-mono text-xs outline-none flex-1 cursor-pointer"
                            >
                              {HOURS_12.map((h) => (
                                <option key={h} value={h} className="bg-slate-950 text-white">
                                  {h}
                                </option>
                              ))}
                            </select>
                          </div>

                          <span className="text-cyan-glow font-bold">:</span>

                          {/* Minute selector */}
                          <div className="flex-1 flex items-center gap-1.5 bg-black/90 border border-slate-800 rounded-lg p-1.5">
                            <span className="text-slate-500 text-[10px] pl-1">MIN:</span>
                            <select
                              value={customMinute}
                              onChange={(e) => {
                                const m = e.target.value;
                                setCustomMinute(m);
                                const new12 = `${customHour}:${m} ${customPeriod}`;
                                setCustomTimeInput(new12);
                                setData({
                                  ...data,
                                  briefingTime: `${new12} (${data.timezoneMode === 'LOCAL' ? detectedTimezone : 'UTC'})`,
                                });
                              }}
                              className="bg-transparent text-white font-mono text-xs outline-none flex-1 cursor-pointer"
                            >
                              {MINUTES_12.map((m) => (
                                <option key={m} value={m} className="bg-slate-950 text-white">
                                  {m}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* AM / PM Toggle Buttons */}
                        <div className="flex items-center gap-1 p-1 bg-black/90 border border-slate-800 rounded-lg">
                          <button
                            type="button"
                            onClick={() => {
                              cyberAudio.playClick(1000);
                              setCustomPeriod('AM');
                              const new12 = `${customHour}:${customMinute} AM`;
                              setCustomTimeInput(new12);
                              setData({
                                ...data,
                                briefingTime: `${new12} (${data.timezoneMode === 'LOCAL' ? detectedTimezone : 'UTC'})`,
                              });
                            }}
                            className={`flex-1 py-1 rounded text-xs font-mono font-bold transition-all ${
                              customPeriod === 'AM'
                                ? 'bg-cyan-glow text-black shadow-neon-cyan'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            AM
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              cyberAudio.playClick(1000);
                              setCustomPeriod('PM');
                              const new12 = `${customHour}:${customMinute} PM`;
                              setCustomTimeInput(new12);
                              setData({
                                ...data,
                                briefingTime: `${new12} (${data.timezoneMode === 'LOCAL' ? detectedTimezone : 'UTC'})`,
                              });
                            }}
                            className={`flex-1 py-1 rounded text-xs font-mono font-bold transition-all ${
                              customPeriod === 'PM'
                                ? 'bg-cyan-glow text-black shadow-neon-cyan'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            PM
                          </button>
                        </div>
                      </div>

                      {/* Manual Quick Entry input with instant 12-hour auto-conversion */}
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={customTimeInput}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCustomTimeInput(val);
                            const converted = formatTo12Hour(val);
                            if (converted.trim()) {
                              setData({
                                ...data,
                                briefingTime: `${converted.trim()} (${data.timezoneMode === 'LOCAL' ? detectedTimezone : 'UTC'})`,
                              });
                            }
                          }}
                          placeholder={t.customTimePlaceholder}
                          className="flex-1 rounded-lg bg-black/90 border border-slate-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-glow font-mono"
                        />
                        {customTimeInput && (
                          <span className="text-[11px] font-mono text-emerald-tactical shrink-0 px-2 py-1 rounded bg-emerald-tactical/10 border border-emerald-tactical/30">
                            12H: {formatTo12Hour(customTimeInput)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Live Selected Schedule Telemetry Pill */}
                    <div className="p-3 rounded-xl bg-black/80 border border-emerald-tactical/30 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2 text-slate-300">
                        <CalendarIcon className="w-4 h-4 text-emerald-tactical" />
                        <span>
                          <strong className="text-white">{data.briefingDate}</strong> @ <strong className="text-cyan-glow">{data.briefingTime}</strong>
                        </span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-tactical/20 text-emerald-tactical border border-emerald-tactical/40 font-bold">
                        {data.briefingDuration} BRIEFING
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Encrypted Contact & Confirmation */}
              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <Lock className="w-5 h-5 text-cyan-glow" />
                      {t.step4Title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {t.step4Desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Alias */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                        {t.aliasLabel}
                      </label>
                      <input
                        type="text"
                        value={data.clientAlias}
                        onChange={(e) => setData({ ...data, clientAlias: e.target.value })}
                        placeholder={t.aliasPlaceholder}
                        className="w-full rounded-xl bg-black/60 border border-slate-800 p-3 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-glow font-mono"
                      />
                    </div>

                    {/* Preferred Secure Channel */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                        {t.channelLabel}
                      </label>
                      <select
                        value={data.preferredChannel}
                        onChange={(e) =>
                          setData({
                            ...data,
                            preferredChannel: e.target.value as BookingData['preferredChannel'],
                          })
                        }
                        className="w-full rounded-xl bg-black/90 border border-slate-800 p-3 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-glow font-mono"
                      >
                        <option value="SIGNAL">Signal (Recommended / Sealed Sender)</option>
                        <option value="TELEGRAM">Telegram (Secret Chat)</option>
                        <option value="DISCORD">Discord (Private C2 Enclave)</option>
                        <option value="PGP_EMAIL">PGP-Encrypted Email</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Handle / Address */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-cyan-glow mb-2 flex items-center justify-between">
                      <span>{t.handleLabel}</span>
                      <span className="text-emerald-tactical text-[11px] font-normal flex items-center gap-1">
                        <KeyRound className="w-3 h-3" />
                        {t.zeroKnowledgeBadge}
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      value={data.contactHandle}
                      onChange={(e) => {
                        setValidationError(null);
                        setData({ ...data, contactHandle: e.target.value });
                      }}
                      placeholder={t.handlePlaceholder}
                      className="w-full rounded-xl bg-black/60 border border-cyan-glow/40 p-3 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-glow font-mono shadow-inner"
                    />
                    {validationError && (
                      <p className="mt-2 text-xs font-mono text-crimson-tactical flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {validationError}
                      </p>
                    )}
                  </div>

                  {/* Summary recap snippet */}
                  <div className="p-4 rounded-xl bg-black/80 border border-slate-800 text-xs font-mono text-slate-300 space-y-1.5">
                    <div className="text-cyan-glow font-bold flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.overviewTitle}
                    </div>
                    <div>&bull; {t.overviewServices} <span className="text-white">{data.selectedServices.length} {language === 'bn' ? 'টি মডিউল' : 'module(s)'}</span></div>
                    <div>&bull; {t.overviewPriority} <span className="text-emerald-tactical">{data.priority}</span></div>
                    <div>&bull; {t.overviewBriefing} <span className="text-white">{data.briefingDate} @ {data.briefingTime} ({data.briefingDuration})</span></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stepper Navigation Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.backBtn}</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-cyan-glow hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-neon-cyan"
                >
                  <span>{t.nextBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 rounded-xl bg-gradient-to-r from-emerald-tactical via-emerald-400 to-cyan-glow text-black font-mono text-xs font-extrabold uppercase tracking-widest flex items-center gap-2 shadow-neon-emerald hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.submitBtn}</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
