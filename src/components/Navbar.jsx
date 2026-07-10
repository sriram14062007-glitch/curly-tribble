import React from 'react';
import {
  ShieldAlert,
  Radio,
  Navigation,
  Leaf,
  Users,
  Globe,
  Sparkles,
  Award,
  Activity,
  MapPin,
  CheckCircle2
} from 'lucide-react';

export default function Navbar({
  selectedStadium,
  onSelectStadium,
  stadiums,
  activePersona,
  setActivePersona,
  aiHealthScore
}) {
  const personas = [
    {
      id: 'operations',
      label: 'AI Command Center',
      sublabel: 'Venue Ops & Crowd Flow',
      icon: Radio,
      badge: 'LIVE TELEMETRY',
      color: 'cyan'
    },
    {
      id: 'fan',
      label: 'Fan Nexus & Wayfinder',
      sublabel: 'Multilingual Concierge',
      icon: Navigation,
      badge: '12 LANGUAGES',
      color: 'gold'
    },
    {
      id: 'sustainability',
      label: 'Green Transit & Carbon',
      sublabel: 'Eco-Tokens & Mobility',
      icon: Leaf,
      badge: 'ZERO EMISSION',
      color: 'emerald'
    },
    {
      id: 'volunteer',
      label: 'Volunteer AI Dispatch',
      sublabel: 'Dynamic Task Playbooks',
      icon: Users,
      badge: 'SQUAD ACTIVE',
      color: 'rose'
    }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[rgba(4,7,17,0.88)] backdrop-blur-xl">
      {/* Top Tournament Ticker Bar */}
      <div className="border-b border-white/5 bg-gradient-to-r from-cyan-950/40 via-slate-900/60 to-amber-950/40 px-4 py-1.5 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-400 border border-cyan-500/30">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              FIFA WORLD CUP 2026™ // AURA GENAI OS
            </span>
            <span className="hidden sm:inline text-slate-300 font-medium">
              Live Match: <strong className="text-amber-400">{selectedStadium.currentMatch.homeTeam.flag} {selectedStadium.currentMatch.homeTeam.name} vs {selectedStadium.currentMatch.awayTeam.name} {selectedStadium.currentMatch.awayTeam.flag}</strong> ({selectedStadium.currentMatch.stage})
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono">
              <Activity className="h-3.5 w-3.5" />
              <span>AI System Flow: {aiHealthScore}% Optimal</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Globe className="h-3.5 w-3.5 text-cyan-400" />
              <span>Multilingual Engine: Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30">
              <Sparkles className="h-6 w-6 text-slate-950 animate-pulse" />
              <div className="absolute -bottom-1 -right-1 rounded-full bg-amber-400 px-1 py-0.2 text-[9px] font-extrabold text-black">
                AI
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                  AURA <span className="text-cyan-400">2026</span>
                </span>
                <span className="badge badge-gold hidden sm:inline-flex">
                  OFFICIAL GENAI SUITE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Next-Gen Stadium Intelligence & Neural Tournament Experience
              </p>
            </div>
          </div>

          {/* Stadium Selector dropdown */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-slate-900/80 px-3 py-2 border border-white/10">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">HOST VENUE:</span>
              <select
                value={selectedStadium.id}
                onChange={(e) => {
                  const found = stadiums.find(s => s.id === e.target.value);
                  if (found) onSelectStadium(found);
                }}
                className="bg-transparent text-sm font-bold text-cyan-300 focus:outline-none cursor-pointer"
              >
                {stadiums.map((stadium) => (
                  <option key={stadium.id} value={stadium.id} className="bg-slate-900 text-white">
                    {stadium.name} ({stadium.city})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Persona Switcher Tabs */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {personas.map((p) => {
            const Icon = p.icon;
            const isActive = activePersona === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePersona(p.id)}
                className={`group relative flex items-center gap-3 rounded-xl p-3 text-left transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-slate-900/90 to-slate-800/90 border-2 border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.25)]'
                    : 'bg-slate-900/40 border border-white/10 hover:border-white/20 hover:bg-slate-900/70'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/40'
                      : 'bg-slate-800 text-slate-300 group-hover:text-cyan-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-bold truncate ${
                        isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {p.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate">{p.sublabel}</p>
                </div>
                {isActive && (
                  <div className="absolute top-2 right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
