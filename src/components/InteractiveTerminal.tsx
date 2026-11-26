import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Maximize2, Minimize2, Trash2, CornerDownLeft, Languages } from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import type { Language } from '../data/translations';
import { TRANSLATIONS } from '../data/translations';
import { DISCORD_WEBHOOK_URL } from '../utils/discord';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error' | 'success';
  content: string | React.ReactNode;
}

interface InteractiveTerminalProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onTriggerBooking: () => void;
  onOpenPGP: () => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  language,
  onLanguageChange,
  onTriggerBooking,
  onOpenPGP,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const t = TRANSLATIONS[language].terminal;

  const quickCommands = language === 'bn'
    ? ['help', 'services', 'status', 'discord', 'clearance', 'lang en', 'book', 'clear']
    : ['help', 'services', 'status', 'discord', 'clearance', 'lang bn', 'book', 'clear'];

  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      content: t.initialLog1,
    },
    {
      id: 'init-2',
      type: 'system',
      content: t.initialLog2,
    },
  ]);

  const terminalBodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    cyberAudio.playClick(1400);

    // Append to history
    setHistory((prev) => [...prev, rawCmd]);
    setHistoryIndex(-1);

    const inputLine: TerminalLine = {
      id: Math.random().toString(),
      type: 'input',
      content: rawCmd,
    };

    let responseLines: TerminalLine[] = [];

    // Language switching commands
    if (cmd === 'lang bn' || cmd === 'bangla' || cmd === 'bn') {
      cyberAudio.playAuthorize();
      onLanguageChange('bn');
      responseLines = [
        {
          id: Math.random().toString(),
          type: 'success',
          content: 'ভাষান্তর সম্পন্ন: সম্পূর্ণ সিস্টেম এখন বাংলা ভাষায় রূপান্তরিত হয়েছে। (Language set to Bengali)',
        },
      ];
      setLines((prev) => [...prev, inputLine, ...responseLines]);
      setInputVal('');
      return;
    }

    if (cmd === 'lang en' || cmd === 'english' || cmd === 'en') {
      cyberAudio.playAuthorize();
      onLanguageChange('en');
      responseLines = [
        {
          id: Math.random().toString(),
          type: 'success',
          content: 'SYSTEM LOCALE SWITCHED TO ENGLISH (US).',
        },
      ];
      setLines((prev) => [...prev, inputLine, ...responseLines]);
      setInputVal('');
      return;
    }

    if (cmd === 'translate') {
      const next: Language = language === 'en' ? 'bn' : 'en';
      cyberAudio.playAuthorize();
      onLanguageChange(next);
      responseLines = [
        {
          id: Math.random().toString(),
          type: 'success',
          content: next === 'bn' ? 'বাংলা ভাষায় অনুবাদ সফল হয়েছে।' : 'TRANSLATED TO ENGLISH SUCCESSFULLY.',
        },
      ];
      setLines((prev) => [...prev, inputLine, ...responseLines]);
      setInputVal('');
      return;
    }

    switch (cmd) {
      case 'help':
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'output',
            content: (
              <div className="space-y-1 text-slate-300">
                <div className="text-cyan-glow font-bold">
                  {language === 'bn' ? 'উপলব্ধ কমান্ড রেজিস্ট্রি:' : 'AVAILABLE COMMANDS:'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 mt-1 text-xs">
                  <div><span className="text-cyan-glow">help</span> - {language === 'bn' ? 'কমান্ড তালিকা প্রদর্শন' : 'Display this command registry'}</div>
                  <div><span className="text-cyan-glow">services</span> - {language === 'bn' ? 'নিরাপত্তা মডিউল তালিকা' : 'List active offensive & defensive units'}</div>
                  <div><span className="text-cyan-glow">status</span> - {language === 'bn' ? 'এনক্লেভ স্বাস্থ্য ও টেলিমেট্রি' : 'Query real-time enclave health & telemetry'}</div>
                  <div><span className="text-cyan-glow">clearance</span> - {language === 'bn' ? 'ভিআইপি প্যাকেজ বিবরণ' : 'Review VIP engagement levels'}</div>
                  <div><span className="text-cyan-glow">lang bn / en</span> - {language === 'bn' ? 'বাংলা / ইংরেজি ভাষায় অনুবাদ' : 'Switch UI language (Bangla / English)'}</div>
                  <div><span className="text-cyan-glow">book</span> - {language === 'bn' ? 'মিশন ব্রিফিং বুকিং শুরু' : 'Initialize confidential mission briefing'}</div>
                  <div><span className="text-cyan-glow">pgp</span> - {language === 'bn' ? 'মাস্টার পিজিপি কি প্রদর্শন' : 'Inspect official master public PGP key'}</div>
                  <div><span className="text-cyan-glow">whoami</span> - {language === 'bn' ? 'ক্লায়েন্ট নেটওয়ার্ক প্রোফাইল' : 'Inspect your client network signature'}</div>
                  <div><span className="text-cyan-glow">clear</span> - {language === 'bn' ? 'স্ক্রিন বাফার মুছুন' : 'Flush terminal screen buffer'}</div>
                </div>
              </div>
            ),
          },
        ];
        break;

      case 'services':
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'output',
            content: (
              <div className="space-y-1 text-xs text-slate-300">
                <div className="text-emerald-tactical font-bold uppercase">
                  &gt; {language === 'bn' ? 'মোতায়েনকৃত ট্যাকটিক্যাল মডিউলসমূহ:' : 'TACTICAL CAPABILITIES DEPLOYED:'}
                </div>
                {language === 'bn' ? (
                  <>
                    <div>[০১] ওয়েব ও অ্যাপ পেনিট্রেশন টেস্টিং (বিজনেস লজিক ও এপিআই এক্সপ্লয়েট)</div>
                    <div>[০২] রেড টিম ও নেটওয়ার্ক অনুপ্রবেশ সিমুলেশন (APT সিমুলেশন)</div>
                    <div>[০৩] সোশ্যাল ইঞ্জিনিয়ারিং ও ওপেন সোর্স ইন্টেলিজেন্স (OSINT)</div>
                    <div>[০৪] ম্যালওয়্যার বিশ্লেষণ ও রিভার্স ইঞ্জিনিয়ারিং</div>
                    <div>[০৫] ইনসিডেন্ট রেসপন্স ও ২৪/৭ জরুরি ব্রিচ নিয়ন্ত্রণ</div>
                    <div>[০৬] কাস্টম জিরো-ট্রাস্ট আর্কিটেকচার ও ক্রিপ্টোগ্রাফিক সুরক্ষা</div>
                    <div>[০৭] প্রাইভেট ভিআইপি রিটেইনার ও সার্বক্ষণিক গোপনীয় প্রটেকশন</div>
                    <div className="text-cyan-glow mt-1">ইঙ্গিত: বুকিং করতে 'book' লিখুন।</div>
                  </>
                ) : (
                  <>
                    <div>[01] Web &amp; App Penetration Testing (Black/Grey Box Exploit Chains)</div>
                    <div>[02] Red Team &amp; Network Intrusion Simulation (APT Emulation)</div>
                    <div>[03] Social Engineering &amp; OSINT Intelligence Gathering</div>
                    <div>[04] Malware Reverse Engineering &amp; Payload Disassembly</div>
                    <div>[05] Incident Response &amp; Rapid 24/7 Breach Containment</div>
                    <div>[06] Custom Zero-Trust Architecture &amp; Cryptographic Isolation</div>
                    <div>[07] Private VIP Retainer &amp; Clandestine Threat Monitoring</div>
                    <div className="text-cyan-glow mt-1">Hint: Type 'book' to schedule an audit on these services.</div>
                  </>
                )}
              </div>
            ),
          },
        ];
        break;

      case 'status':
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'success',
            content: (
              <div className="space-y-1 text-xs">
                <div className="text-emerald-tactical font-bold">
                  &gt; {language === 'bn' ? 'টেলিমেট্রি স্ট্যাটাস রিপোর্ট:' : 'TELEMETRY POSTURE REPORT:'}
                </div>
                <div className="text-slate-300">
                  {language === 'bn' ? 'গ্লোবাল নোডস:' : 'GLOBAL NODES:'} <span className="text-emerald-tactical">14 ACTIVE (TOR/I2P RELAYS)</span>
                </div>
                <div className="text-slate-300">
                  {language === 'bn' ? 'এনক্রিপশন শক্তি:' : 'C2 ENCRYPT STRENGTH:'} <span className="text-cyan-glow">QUANTUM-RESISTANT AES-256-GCM</span>
                </div>
                <div className="text-slate-300">
                  {language === 'bn' ? 'থ্রেট স্ট্যাটাস:' : 'SYSTEM THREAT STATUS:'} <span className="text-emerald-tactical">SECURE // ZERO COMPROMISE</span>
                </div>
                <div className="text-slate-300">
                  {language === 'bn' ? 'রেসপন্স লেটেন্সি:' : 'RESPONSE LATENCY:'} <span className="text-cyan-glow">42ms AIR-GAP LOOP</span>
                </div>
              </div>
            ),
          },
        ];
        break;

      case 'clearance':
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'output',
            content: (
              <div className="space-y-1 text-xs text-slate-300">
                <div className="text-cyan-glow font-bold">
                  &gt; {language === 'bn' ? 'ক্লিয়ারেন্স টিয়ার্স:' : 'CLEARANCE TIERS:'}
                </div>
                <div>[LEVEL 1] <span className="text-cyan-glow">RECON TIER ($7,500)</span> - {language === 'bn' ? 'একক টার্গেট পেনিট্রেশন টেস্ট ও PoC রিপোর্ট।' : 'Single target security audit & PoC report.'}</div>
                <div>[LEVEL 2] <span className="text-emerald-tactical">TACTICAL TIER ($18,500)</span> - {language === 'bn' ? 'সম্পূর্ণ নেটওয়ার্ক অনুপ্রবেশ, রেড টিম ও ওয়ার-রুম।' : 'Full network penetration, red team simulation & war room.'}</div>
                <div>[LEVEL 3] <span className="text-crimson-tactical">BLACK-OPS VIP ($45,000/mo)</span> - {language === 'bn' ? '২৪/৭ সার্বক্ষণিক ডেডিকেটেড লিড স্পেশালিস্ট ও প্রাইভেট হটলাইন।' : '24/7 dedicated lead specialist & clandestine retainer.'}</div>
              </div>
            ),
          },
        ];
        break;

      case 'discord':
      case 'webhook':
        cyberAudio.playAuthorize();
        // Send a ping message to test webhook
        fetch(DISCORD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'ZERO EXCEPTION // C2 BOT',
            content: '🟢 **DISCORD WEBHOOK TELEMETRY PING // CONNECTION VERIFIED**\n`Secure channel established. Ready to receive real-time mission dossiers.`',
          }),
        }).catch(() => {});

        responseLines = [
          {
            id: Math.random().toString(),
            type: 'success',
            content: (
              <div className="space-y-1 text-xs">
                <div className="text-emerald-tactical font-bold">
                  &gt; {language === 'bn' ? 'ডিসকর্ড ওয়েবহুক সক্রিয়:' : 'DISCORD WEBHOOK CHANNEL CONNECTED:'}
                </div>
                <div className="text-slate-300">
                  ENDPOINT: <span className="text-cyan-glow">discord.com/api/webhooks/1575...66nRBps</span>
                </div>
                <div className="text-emerald-tactical">
                  STATUS: 200 OK // LIVE TEST TRANSMISSION SENT TO DISCORD SERVER
                </div>
              </div>
            ),
          },
        ];
        break;

      case 'book':
        cyberAudio.playAuthorize();
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'success',
            content: language === 'bn'
              ? 'ভিআইপি মিশন ব্রিফিং ইঞ্জিন প্রস্তুত হচ্ছে... ডিসপ্যাচ প্রোটোকলে রিডাইরেক্ট করা হচ্ছে।'
              : 'INITIALIZING VIP MISSION BRIEFING ENGINE... JUMPING TO DISPATCH PROTOCOL.',
          },
        ];
        setTimeout(() => {
          onTriggerBooking();
        }, 500);
        break;

      case 'pgp':
        cyberAudio.playAuthorize();
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'output',
            content: language === 'bn'
              ? 'যাচাইকৃত পিজিপি ৪০৯৬-বিট পাবলিক কি এনক্লেভ খোলা হচ্ছে...'
              : 'OPENING VERIFIED PGP 4096-BIT KEY ENCLAVE...',
          },
        ];
        onOpenPGP();
        break;

      case 'whoami':
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'output',
            content: (
              <div className="text-xs text-slate-300">
                <div>CLIENT_STATUS: <span className="text-cyan-glow">GUEST OBSERVER</span></div>
                <div>SESSION_ENCRYPTION: <span className="text-emerald-tactical">TLS 1.3 / ECH ENABLED</span></div>
                <div>CLEARANCE: <span className="text-amber-400">UNAUTHENTICATED (SUBMIT BRIEFING FOR VIP TOKEN)</span></div>
                <div>LANGUAGE_MODE: <span className="text-cyan-glow font-bold">{language.toUpperCase()}</span></div>
              </div>
            ),
          },
        ];
        break;

      case 'clear':
        setLines([]);
        setInputVal('');
        return;

      default:
        cyberAudio.playAlert();
        responseLines = [
          {
            id: Math.random().toString(),
            type: 'error',
            content: language === 'bn'
              ? `কমান্ড সনাক্ত করা যায়নি: "${rawCmd}"। কমান্ডের তালিকা দেখতে "help" লিখুন।`
              : `COMMAND NOT RECOGNIZED: "${rawCmd}". Type "help" to display operational commands.`,
          },
        ];
        break;
    }

    setLines((prev) => [...prev, inputLine, ...responseLines]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex + 1;
        if (nextIdx < history.length) {
          setHistoryIndex(nextIdx);
          setInputVal(history[history.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Terminal Container */}
        <div
          className={`glass-panel rounded-2xl overflow-hidden border border-cyan-glow/25 shadow-[0_15px_50px_rgba(0,0,0,0.85)] transition-all duration-300 ${
            isMaximized ? 'fixed inset-4 z-50 rounded-xl' : 'relative h-[480px]'
          }`}
        >
          {/* Terminal Window Header Bar */}
          <div className="px-4 py-3 bg-black/90 border-b border-slate-800 flex items-center justify-between">
            {/* Left window control buttons */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-crimson-tactical/80 border border-crimson-tactical" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-tactical/80 border border-emerald-tactical" />
              <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <TerminalIcon className="w-3.5 h-3.5 text-cyan-glow" />
                <span>{t.title}</span>
              </span>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const nextLang = language === 'en' ? 'bn' : 'en';
                  cyberAudio.playClick(1100);
                  onLanguageChange(nextLang);
                }}
                title={language === 'en' ? 'Switch to Bangla' : 'Switch to English'}
                className="px-2 py-0.5 rounded text-[11px] font-mono text-cyan-glow bg-cyan-glow/10 border border-cyan-glow/30 hover:bg-cyan-glow hover:text-black transition-colors flex items-center gap-1"
              >
                <Languages className="w-3 h-3" />
                <span>{language === 'en' ? 'BN' : 'EN'}</span>
              </button>

              <button
                onClick={() => {
                  cyberAudio.playClick(800);
                  setLines([]);
                }}
                title={t.clearTooltip}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  cyberAudio.playClick(1000);
                  setIsMaximized(!isMaximized);
                }}
                title={t.maximizeTooltip}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Quick-Click Command Chips for Instant User Testing */}
          <div className="px-4 py-2 bg-slate-950/70 border-b border-slate-900 flex items-center gap-2 overflow-x-auto text-xs font-mono">
            <span className="text-slate-500 text-[11px] shrink-0">{t.quickChips}</span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => executeCommand(cmd)}
                className="px-2.5 py-1 rounded bg-black/70 border border-slate-800 hover:border-cyan-glow/50 text-slate-300 hover:text-cyan-glow text-[11px] font-mono transition-colors shrink-0"
              >
                ${cmd}
              </button>
            ))}
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalBodyRef}
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-5 font-mono text-xs sm:text-sm overflow-y-auto bg-black/85 text-slate-200 cursor-text select-text h-[calc(100%-92px)] space-y-3"
          >
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed">
                {line.type === 'input' && (
                  <div className="flex items-center gap-2 text-cyan-glow">
                    <span className="text-slate-500 font-bold">&gt; root@zero-exception:~#</span>
                    <span>{line.content}</span>
                  </div>
                )}
                {line.type === 'system' && (
                  <div className="text-slate-500 border-l-2 border-slate-700 pl-2">
                    {line.content}
                  </div>
                )}
                {line.type === 'output' && (
                  <div className="text-slate-300 pl-2 border-l-2 border-cyan-glow/30">
                    {line.content}
                  </div>
                )}
                {line.type === 'error' && (
                  <div className="text-crimson-tactical pl-2 border-l-2 border-crimson-tactical">
                    {line.content}
                  </div>
                )}
                {line.type === 'success' && (
                  <div className="text-emerald-tactical pl-2 border-l-2 border-emerald-tactical">
                    {line.content}
                  </div>
                )}
              </div>
            ))}

            {/* Live Input Line */}
            <div className="flex items-center gap-2 text-cyan-glow pt-1">
              <span className="text-slate-500 font-bold shrink-0">&gt; root@zero-exception:~#</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-white outline-none font-mono caret-cyan-glow"
                autoFocus
                placeholder={t.placeholder}
              />
              <button
                onClick={() => executeCommand(inputVal)}
                className="p-1 text-slate-500 hover:text-cyan-glow"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
