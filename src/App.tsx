import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { CursorAura } from './components/CursorAura';
import { ParticleNetwork } from './components/ParticleNetwork';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Tiers } from './components/Tiers';
import { BookingEngine } from './components/BookingEngine';
import type { BookingData } from './components/BookingEngine';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { MissionTicketModal } from './components/MissionTicketModal';
import { PGPModal } from './components/PGPModal';
import type { Language } from './data/translations';
import { sendDiscordMissionNotification } from './utils/discord';

export function App() {
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [pgpModalOpen, setPgpModalOpen] = useState(false);
  
  // Mission ticket state
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [activeTicket, setActiveTicket] = useState<{
    ticketId: string;
    bookingData: BookingData;
    timestamp: string;
    shaHash: string;
  } | null>(null);

  const scrollToBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCapabilities = () => {
    const el = document.getElementById('capabilities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTerminal = () => {
    const el = document.getElementById('terminal');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSubmitted = (ticket: {
    ticketId: string;
    bookingData: BookingData;
    timestamp: string;
    shaHash: string;
  }) => {
    setActiveTicket(ticket);
    setTicketModalOpen(true);
    // Instant asynchronous dispatch to client Discord webhook
    sendDiscordMissionNotification(ticket);
  };

  return (
    <div className="min-h-screen bg-[#040508] text-slate-100 relative selection:bg-cyan-glow/20 selection:text-cyan-glow overflow-x-hidden">
      {/* 1.5s Cinematic Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Custom Tactical Cursor Aura */}
      <CursorAura />

      {/* Cyber Grid Texture Overlay */}
      <div className="fixed inset-0 cyber-grid pointer-events-none opacity-40 z-0" />

      {/* Interactive Particle Constellation Canvas */}
      <ParticleNetwork />

      {/* Floating Glass Navigation */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        onOpenBooking={() => scrollToBooking()}
        onOpenTerminal={scrollToTerminal}
      />

      {/* Main Content Layout */}
      <main className="relative z-10">
        {/* VIP Hero Section */}
        <Hero
          language={language}
          onInitializeBooking={() => scrollToBooking()}
          onExploreCapabilities={scrollToCapabilities}
        />

        {/* Full-Spectrum Capabilities (Bento Grid + Category Filter) */}
        <Capabilities
          language={language}
          onSelectAndBook={(serviceId) => scrollToBooking(serviceId)}
        />

        {/* Interactive Live Hacker Terminal */}
        <InteractiveTerminal
          language={language}
          onLanguageChange={setLanguage}
          onTriggerBooking={() => scrollToBooking()}
          onOpenPGP={() => setPgpModalOpen(true)}
        />

        {/* VIP Clearance & Engagement Tiers */}
        <Tiers
          language={language}
          onSelectTier={(tierId) => {
            if (tierId === 'recon-tier') scrollToBooking('web-app-pentest');
            else if (tierId === 'tactical-tier') scrollToBooking('red-team-intrusion');
            else scrollToBooking('vip-private-consulting');
          }}
        />

        {/* Encrypted Multi-Step Booking Engine */}
        <BookingEngine
          language={language}
          initialServiceId={selectedServiceId}
          onBookingSubmitted={handleBookingSubmitted}
        />

        {/* Security Guarantees & Accordion FAQ */}
        <FAQSection language={language} />
      </main>

      {/* Encrypted Footer */}
      <Footer
        language={language}
        onOpenPGP={() => setPgpModalOpen(true)}
        onOpenTerminal={scrollToTerminal}
      />

      {/* Modals */}
      <MissionTicketModal
        language={language}
        isOpen={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        ticket={activeTicket}
      />

      <PGPModal
        isOpen={pgpModalOpen}
        onClose={() => setPgpModalOpen(false)}
      />
    </div>
  );
}

export default App;
