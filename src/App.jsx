import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CommandCenterView from './components/operations/CommandCenterView';
import FanNexusView from './components/fan/FanNexusView';
import GreenTransitView from './components/sustainability/GreenTransitView';
import VolunteerDispatchView from './components/volunteer/VolunteerDispatchView';
import WelcomeRoleModal from './components/WelcomeRoleModal';
import { FIFA_STADIUMS, INITIAL_ANOMALIES } from './data/stadiumsData';
import { Terminal, ShieldAlert, Sparkles, Activity, HelpCircle } from 'lucide-react';

export default function App() {
  const [stadiums, setStadiums] = useState(FIFA_STADIUMS);
  const [selectedStadium, setSelectedStadium] = useState(FIFA_STADIUMS[0]);
  const [activePersona, setActivePersona] = useState('fan'); // Default to Fan for easiest first experience
  const [anomalies, setAnomalies] = useState(INITIAL_ANOMALIES);
  const [ecoTokens, setEcoTokens] = useState(150);
  const [aiHealthScore, setAiHealthScore] = useState(99.4);
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(true);
  const [auditLogs, setAuditLogs] = useState([
    'AURA GenAI Core v3.1 Pro initialized across 16 Host Stadium telemetry nodes.',
    'MetLife Stadium turnstiles A-F streaming real-time LiDAR density data.',
    'Multilingual Translation Concierge active in 12+ FIFA World Cup languages.'
  ]);

  const handleAddLog = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setAuditLogs((prev) => [`[${timestamp}] ${message}`, ...prev.slice(0, 19)]);
  };

  const handleResolveAnomaly = (anomId) => {
    handleAddLog(`Resolved Anomaly ID [${anomId}] via AURA Automated Dispatch.`);
  };

  const handleSelectStadium = (stadium) => {
    setSelectedStadium(stadium);
    handleAddLog(`Switched Host Venue context to: ${stadium.name}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-dark-0)] text-[var(--text-primary)]">
      {/* Interactive Onboarding Welcome Guide Modal */}
      <WelcomeRoleModal
        isOpen={isWelcomeModalOpen}
        onClose={() => setIsWelcomeModalOpen(false)}
        onSelectPersona={(roleId) => {
          setActivePersona(roleId);
          handleAddLog(`User selected Persona: ${roleId.toUpperCase()}`);
        }}
      />

      {/* Navbar with Persona Switcher & Stadium Selector */}
      <Navbar
        selectedStadium={selectedStadium}
        onSelectStadium={handleSelectStadium}
        stadiums={stadiums}
        activePersona={activePersona}
        setActivePersona={setActivePersona}
        aiHealthScore={aiHealthScore}
      />

      {/* Main Dynamic View Content */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pt-6">
        {activePersona === 'operations' && (
          <CommandCenterView
            stadium={selectedStadium}
            anomalies={anomalies}
            onResolveAnomaly={handleResolveAnomaly}
            onAddLog={handleAddLog}
          />
        )}

        {activePersona === 'fan' && (
          <FanNexusView
            stadium={selectedStadium}
          />
        )}

        {activePersona === 'sustainability' && (
          <GreenTransitView
            stadium={selectedStadium}
            ecoTokens={ecoTokens}
            onAddEcoTokens={(amount) => {
              setEcoTokens(prev => prev + amount);
              handleAddLog(`Fan claimed +${amount} Eco-Tokens for zero-emission transit pledge.`);
            }}
          />
        )}

        {activePersona === 'volunteer' && (
          <VolunteerDispatchView
            stadium={selectedStadium}
          />
        )}
      </main>

      {/* Persistent Live AI Telemetry Log Footer */}
      <footer className="border-t border-[var(--glass-border)] bg-[rgba(4,7,17,0.95)] backdrop-blur-md py-4 px-4 text-xs">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Terminal className="h-4 w-4 text-cyan-400 shrink-0" />
            <span className="font-mono text-cyan-300 font-bold">AURA SYSTEM LOG:</span>
            <span className="truncate max-w-xl font-mono text-slate-300">
              {auditLogs[0]}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsWelcomeModalOpen(true)}
              className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/10 text-cyan-300 font-semibold flex items-center gap-1.5 transition"
              title="Open Welcome Guide"
            >
              <HelpCircle className="h-3.5 w-3.5 text-cyan-400" />
              <span>Role Tour Guide</span>
            </button>
            <span className="badge badge-gold">v3.1 PRO ACTIVE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

