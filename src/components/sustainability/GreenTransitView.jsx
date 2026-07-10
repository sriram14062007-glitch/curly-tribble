import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Leaf,
  Train,
  BatteryCharging,
  Award,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Recycle,
  Droplets,
  Sun,
  ShieldCheck
} from 'lucide-react';

export default function GreenTransitView({ stadium, ecoTokens, onAddEcoTokens }) {
  const [ticketId, setTicketId] = useState('METRO-NJT-2026-8842');
  const [claimed, setClaimed] = useState(false);
  const [pledgeMode, setPledgeMode] = useState('Metro Express Rail');

  const handleClaimTokens = () => {
    if (claimed) return;
    setClaimed(true);
    onAddEcoTokens(50);

    // Trigger celebratory green & gold confetti explosion
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00e676', '#f5b938', '#00f0ff']
      });
    } catch (e) {
      // fallback if canvas-confetti fails gracefully
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 border-l-4 border-l-emerald-400 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-emerald">FIFA 2026 SUSTAINABILITY COMMAND</span>
            <span className="text-xs text-slate-400 font-mono">CARBON NEUTRAL TARGET</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-white mt-1">
            Green Transit & Carbon Optimization Hub
          </h2>
          <p className="text-sm text-slate-300">
            AI dynamic transit balancing and attendee green travel rewards for {stadium.name}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-900/90 px-4 py-3 rounded-2xl border border-emerald-500/30">
          <Award className="h-8 w-8 text-amber-400 animate-bounce" />
          <div>
            <span className="text-xs text-slate-400 uppercase font-bold block">YOUR AURA ECO-TOKENS</span>
            <span className="font-mono text-2xl font-extrabold text-emerald-400">{ecoTokens}</span>
          </div>
        </div>
      </div>

      {/* Sustainability Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 border border-emerald-500/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">GREEN TRANSIT SHARE</span>
            <Train className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="font-mono text-3xl font-extrabold text-white">
            {stadium.sustainabilityMetrics.greenTransitShare}%
          </div>
          <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <TrendingUp className="h-3.5 w-3.5" /> +14.2% vs prior matchday
          </p>
        </div>

        <div className="glass-panel p-5 border border-amber-500/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">SOLAR ROOF CONTRIBUTION</span>
            <Sun className="h-5 w-5 text-amber-400" />
          </div>
          <div className="font-mono text-3xl font-extrabold text-white">
            {stadium.sustainabilityMetrics.solarPowerContribution}%
          </div>
          <p className="text-xs text-slate-400 mt-1">Staging & concourse lighting powered</p>
        </div>

        <div className="glass-panel p-5 border border-cyan-500/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">ZERO-WASTE COMPOST RATE</span>
            <Recycle className="h-5 w-5 text-cyan-400" />
          </div>
          <div className="font-mono text-3xl font-extrabold text-white">
            {stadium.sustainabilityMetrics.compostRecyclingRate}%
          </div>
          <p className="text-xs text-cyan-300 mt-1">AI optical waste sorting bins active</p>
        </div>

        <div className="glass-panel p-5 border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">WATER RECYCLING</span>
            <Droplets className="h-5 w-5 text-purple-400" />
          </div>
          <div className="font-mono text-3xl font-extrabold text-white">
            {(stadium.sustainabilityMetrics.waterRecyclingLiters / 1000).toFixed(0)}k L
          </div>
          <p className="text-xs text-slate-400 mt-1">Pitch irrigation & restroom reclamation</p>
        </div>
      </div>

      {/* Transit Modal Split & AI Transit Copilot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Modal Split Visualizer */}
        <div className="glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
              <Train className="h-5 w-5 text-emerald-400" />
              ATTENDEE TRANSIT MODAL SPLIT
            </h3>
            <span className="badge badge-emerald">LIVE SYNC</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-white">Metro & Regional Zero-Emission Rail</span>
                <span className="font-mono text-emerald-400">54.8%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400" style={{ width: '54.8%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-white">Electric Express Shuttle Convoys</span>
                <span className="font-mono text-cyan-300">19.4%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: '19.4%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-white">EV Carpool & Rideshare Hub</span>
                <span className="font-mono text-amber-400">16.2%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-amber-400" style={{ width: '16.2%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-white">Walking / Micromobility Bikes</span>
                <span className="font-mono text-purple-400">9.6%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-purple-400" style={{ width: '9.6%' }} />
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-slate-300 flex items-center justify-between">
            <span>AI Transit Signal Synchronization is active across all exit routes.</span>
            <span className="font-mono font-bold text-emerald-400">0 min delay</span>
          </div>
        </div>

        {/* Claim Eco-Tokens Gamification Box */}
        <div className="glass-panel p-6 border-2 border-emerald-500/40 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="badge badge-gold">FAN GREEN REWARDS</span>
              <Sparkles className="h-5 w-5 text-amber-400" />
            </div>
            <h3 className="font-heading text-xl font-extrabold text-white">
              Claim 50 AURA Eco-Tokens For Using Zero-Emission Transit
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Verify your transit pass or pledge zero-emission post-match travel to unlock discounts on FIFA 2026 sustainable merchandise.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  TRANSIT METHOD
                </label>
                <select
                  value={pledgeMode}
                  onChange={(e) => setPledgeMode(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-white/15 p-2.5 text-xs text-white focus:outline-none focus:border-emerald-400"
                >
                  <option>Metro Express Rail (Meadowlands / K-Line / Linea 2)</option>
                  <option>Zero-Emission Electric Shuttle Fleet</option>
                  <option>4+ Passenger EV Carpool Pass</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  TRANSIT TICKET ID OR BARCODE
                </label>
                <input
                  type="text"
                  value={ticketId}
                  onChange={(e) => setTicketId(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-white/15 p-2.5 text-xs text-emerald-400 font-mono focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
            {!claimed ? (
              <button
                onClick={handleClaimTokens}
                className="w-full py-3.5 px-6 rounded-xl font-heading font-extrabold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:opacity-95 transition shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2"
              >
                <Award className="h-5 w-5" />
                <span>CLAIM +50 ECO-TOKENS NOW</span>
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-400 text-center space-y-1 animate-fadeIn">
                <div className="flex items-center justify-center gap-2 text-emerald-300 font-bold text-sm">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span>50 ECO-TOKENS UNLOCKED!</span>
                </div>
                <p className="text-xs text-slate-300">
                  Your QR Code for 20% off FIFA World Cup 2026 Recycled Jersey is saved in your Fan Nexus wallet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
