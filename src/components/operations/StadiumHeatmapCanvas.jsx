import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, ShieldAlert, Zap, Users, ArrowUpRight } from 'lucide-react';

export default function StadiumHeatmapCanvas({ stadium, selectedZone, onSelectZone }) {
  const [hoveredZone, setHoveredZone] = useState(null);

  // Stadium architectural ring layout coordinates for visual map
  const zoneNodes = stadium.zones.map((zone, idx) => {
    // Position zones radially around center pitch
    const angle = (idx / stadium.zones.length) * Math.PI * 2;
    const radius = 180;
    const cx = 350 + Math.cos(angle) * radius;
    const cy = 250 + Math.sin(angle) * (radius * 0.72);

    let color = '#00e676'; // Emerald
    let glow = 'rgba(0, 230, 118, 0.4)';
    if (zone.density >= 80) {
      color = '#ff2a6d'; // Rose Alert
      glow = 'rgba(255, 42, 109, 0.6)';
    } else if (zone.density >= 65) {
      color = '#f5b938'; // Gold Warning
      glow = 'rgba(245, 185, 56, 0.45)';
    }

    return {
      ...zone,
      cx,
      cy,
      color,
      glow
    };
  });

  return (
    <div className="glass-panel p-5 relative overflow-hidden border border-cyan-500/20">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-ping" />
            <h3 className="text-lg font-bold text-white tracking-wide">
              LIVE DIGITAL TWIN & CROWD HEATMAP // {stadium.name.toUpperCase()}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time biometric turnstile throughput, LiDAR crowd density, and acoustic telemetry
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs bg-slate-900/80 px-3.5 py-2 rounded-xl border border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#00e676] shadow-[0_0_8px_#00e676]" />
            <span className="text-slate-300">Optimal (&lt;65%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#f5b938] shadow-[0_0_8px_#f5b938]" />
            <span className="text-slate-300">Moderate (65-79%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff2a6d] shadow-[0_0_8px_#ff2a6d]" />
            <span className="text-slate-300 font-bold text-rose-400">Bottleneck Risk (&ge;80%)</span>
          </div>
        </div>
      </div>

      {/* Interactive Stadium Map Canvas */}
      <div className="relative w-full aspect-[16/10] max-h-[480px] bg-slate-950/80 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
        {/* Background Cyber Grid */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px]" />

        <svg viewBox="0 0 700 500" className="w-full h-full max-w-[700px]">
          <defs>
            <radialGradient id="pitchGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00e676" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#00e676" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="concourseRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#9d4edd" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* Stadium Outer Bowl Perimeter */}
          <ellipse cx="350" cy="250" rx="280" ry="200" fill="none" stroke="url(#concourseRing)" strokeWidth="2" strokeDasharray="6,4" />
          <ellipse cx="350" cy="250" rx="240" ry="170" fill="rgba(15, 23, 42, 0.6)" stroke="#334155" strokeWidth="1.5" />

          {/* FIFA 2026 Football Pitch */}
          <rect x="230" y="160" width="240" height="180" rx="14" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <line x1="350" y1="160" x2="350" y2="340" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4,4" />
          <circle cx="350" cy="250" r="30" fill="url(#pitchGlow)" stroke="#34d399" strokeWidth="1.5" />

          {/* Pitch Text */}
          <text x="350" y="246" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="Outfit">
            FIFA WORLD CUP 2026™
          </text>
          <text x="350" y="262" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="600" fontFamily="Inter">
            {stadium.currentMatch.homeTeam.code} vs {stadium.currentMatch.awayTeam.code}
          </text>

          {/* Connection Lines from Center Bowl to Zones */}
          {zoneNodes.map((z) => (
            <line
              key={`line-${z.id}`}
              x1="350"
              y1="250"
              x2={z.cx}
              y2={z.cy}
              stroke={z.color}
              strokeWidth={selectedZone?.id === z.id ? '2.5' : '1'}
              strokeOpacity="0.35"
              strokeDasharray={z.density >= 80 ? '3,3' : 'none'}
            />
          ))}

          {/* Interactive Zone Nodes */}
          {zoneNodes.map((z) => {
            const isSelected = selectedZone?.id === z.id;
            const isHovered = hoveredZone?.id === z.id;

            return (
              <g
                key={z.id}
                className="cursor-pointer transition-all duration-300"
                onClick={() => onSelectZone(z)}
                onMouseEnter={() => setHoveredZone(z)}
                onMouseLeave={() => setHoveredZone(null)}
              >
                {/* Pulse ring for high density or selected */}
                {(z.density >= 80 || isSelected) && (
                  <circle
                    cx={z.cx}
                    cy={z.cy}
                    r={isSelected ? 32 : 24}
                    fill="none"
                    stroke={z.color}
                    strokeWidth="2"
                    opacity="0.6"
                  >
                    <animate attributeName="r" values="18;34;18" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0.1;0.8" dur="2s" repeatCount="indefinite" />
                  </circle>
                )}

                {/* Node Circle */}
                <circle
                  cx={z.cx}
                  cy={z.cy}
                  r={isSelected ? 20 : 16}
                  fill={z.color}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? '3' : '1.5'}
                />

                {/* Density % inside circle */}
                <text
                  x={z.cx}
                  y={z.cy + 4}
                  textAnchor="middle"
                  fill="#040711"
                  fontSize="11"
                  fontWeight="900"
                  fontFamily="JetBrains Mono"
                >
                  {z.density}%
                </text>

                {/* Zone Name Badge Banner */}
                <rect
                  x={z.cx - 65}
                  y={z.cy + 22}
                  width="130"
                  height="22"
                  rx="6"
                  fill="rgba(4, 7, 17, 0.92)"
                  stroke={z.color}
                  strokeWidth="1.2"
                />
                <text
                  x={z.cx}
                  y={z.cy + 36}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="700"
                >
                  {z.name.split(' - ')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Telemetry Stats Overlay in Bottom Corner */}
        <div className="absolute bottom-3 right-3 hidden sm:flex items-center gap-3 bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px]">TOTAL THROUGHPUT</span>
            <span className="font-mono font-bold text-cyan-300">2,330 fans/min</span>
          </div>
          <div className="h-6 w-[1px] bg-white/10" />
          <div>
            <span className="text-slate-400 block text-[10px]">EST. BOWL FILL</span>
            <span className="font-mono font-bold text-emerald-400">92.4% On Time</span>
          </div>
        </div>
      </div>

      {/* Selected Zone Detail Strip */}
      {selectedZone && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${
              selectedZone.density >= 80 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
            }`}>
              {selectedZone.density >= 80 ? <AlertTriangle className="h-6 w-6" /> : <Zap className="h-6 w-6" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white text-base">{selectedZone.name}</h4>
                <span className={`badge ${selectedZone.density >= 80 ? 'badge-rose' : 'badge-cyan'}`}>
                  {selectedZone.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{selectedZone.recommendation}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 font-mono text-sm">
            <div>
              <span className="text-slate-400 text-xs block">DENSITY</span>
              <span className="font-bold text-white">{selectedZone.density}%</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">QUEUE WAIT</span>
              <span className="font-bold text-amber-400">{selectedZone.waitMins} mins</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">FLOW RATE</span>
              <span className="font-bold text-cyan-300">{selectedZone.flowRatePerMin} /min</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
