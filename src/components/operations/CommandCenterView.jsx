import React, { useState } from 'react';
import StadiumHeatmapCanvas from './StadiumHeatmapCanvas';
import {
  ShieldAlert,
  Zap,
  Play,
  CheckCircle2,
  Radio,
  Send,
  MessageSquare,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Volume2,
  Layers,
  ArrowRight
} from 'lucide-react';
import { generateOperationalResolution } from '../../services/genAiEngine';
import { speakAnnouncement } from '../../utils/speech';

export default function CommandCenterView({ stadium, anomalies, onResolveAnomaly, onAddLog }) {
  const [selectedZone, setSelectedZone] = useState(stadium.zones[0]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [aiResolution, setAiResolution] = useState(null);
  const [activeLangTab, setActiveLangTab] = useState('English');
  const [dispatchedActions, setDispatchedActions] = useState([]);

  // Preset operations scenarios for instant demo
  const presetQueries = [
    {
      label: 'Gate B Bottleneck Re-routing',
      prompt: 'Gate B density rose to 88%. Generate automated re-routing protocol to Gate C and dispatch Spanish/English volunteer squad.'
    },
    {
      label: 'Pre-Match Thunderstorm Protocol',
      prompt: 'Severe weather alert: Rain starting at kickoff. Activate covered concourse shelters and step-free mobility carts.'
    },
    {
      label: 'Concession Bay 112 Queue Overflow',
      prompt: 'Concession queue Bay 112 blocking aisle. Shift digital menu displays to Express mode and notify nearby fans.'
    }
  ];

  const handleRunAiCopilot = async (promptText) => {
    const query = promptText || customPrompt;
    if (!query) return;

    setIsSynthesizing(true);
    setAiResolution(null);
    try {
      const result = await generateOperationalResolution(query, stadium);
      setAiResolution(result);
      if (result.multilingualBroadcasts && result.multilingualBroadcasts.length > 0) {
        setActiveLangTab(result.multilingualBroadcasts[0].lang);
      }
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleDispatchResolution = (resolution) => {
    setDispatchedActions(prev => [resolution.actionCode, ...prev]);
    onAddLog(`AI DISPATCH EXECUTED [${resolution.actionCode}]: ${resolution.title}`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Venue Security & Status Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-4 border-l-4 border-l-cyan-400">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">ACTIVE VENUE CAPACITY</span>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-white">
              {stadium.currentMatch.attendanceForecast.toLocaleString()}
            </span>
            <span className="badge badge-cyan font-mono">
              {Math.round((stadium.currentMatch.attendanceForecast / stadium.capacity) * 100)}% FULL
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Total Capacity: {stadium.capacity.toLocaleString()}</p>
        </div>

        <div className="glass-panel p-4 border-l-4 border-l-amber-400">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">SECURITY PROTOCOL</span>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-heading text-lg font-bold text-amber-300">
              {stadium.currentMatch.securityLevel}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Facial & Biometric Turnstiles Active</p>
        </div>

        <div className="glass-panel p-4 border-l-4 border-l-emerald-400">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">TURNSTILE THROUGHPUT</span>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-emerald-400">2,330</span>
            <span className="text-xs text-slate-400">fans / min</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Average Entry Speed: 4.2 seconds</p>
        </div>

        <div className="glass-panel p-4 border-l-4 border-l-purple-400">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">WEATHER CONDITIONS</span>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-heading text-lg font-bold text-white">
              {stadium.currentMatch.weather}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Roof/Canopy Status: Monitored</p>
        </div>
      </div>

      {/* Interactive Stadium Digital Twin Map */}
      <StadiumHeatmapCanvas
        stadium={stadium}
        selectedZone={selectedZone}
        onSelectZone={setSelectedZone}
      />

      {/* Live AI Detected Anomalies & One-Click Automated Action Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-400" />
              <h3 className="font-heading text-lg font-bold text-white">
                LIVE AI ANOMALY DETECTION & AUTOMATED RESOLUTION
              </h3>
            </div>
            <span className="badge badge-rose">
              {anomalies.length} ACTIVE INCIDENT{anomalies.length !== 1 ? 'S' : ''}
            </span>
          </div>

          <div className="space-y-3">
            {anomalies.map((anom) => {
              const isResolved = dispatchedActions.includes(anom.id);

              return (
                <div
                  key={anom.id}
                  className={`glass-panel p-5 transition-all duration-300 ${
                    anom.severity === 'CRITICAL' && !isResolved ? 'glow-rose' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2.5 rounded-xl mt-0.5 ${
                          anom.severity === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        }`}
                      >
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-white text-base">{anom.title}</h4>
                          <span
                            className={`badge ${
                              anom.severity === 'CRITICAL' ? 'badge-rose' : 'badge-gold'
                            }`}
                          >
                            {anom.severity}
                          </span>
                          <span className="text-xs text-slate-400">({anom.timestamp})</span>
                        </div>
                        <p className="text-sm text-slate-300 mt-1">{anom.description}</p>
                      </div>
                    </div>

                    {!isResolved ? (
                      <button
                        onClick={() => {
                          handleDispatchResolution({
                            actionCode: anom.id,
                            title: anom.title
                          });
                          onResolveAnomaly(anom.id);
                        }}
                        className="btn-primary shrink-0"
                      >
                        <Zap className="h-4 w-4" />
                        <span>EXECUTE AI RESOLUTION</span>
                      </button>
                    ) : (
                      <span className="badge badge-emerald py-1.5 px-3">
                        <CheckCircle2 className="h-4 w-4" /> AI ACTION DISPATCHED
                      </span>
                    )}
                  </div>

                  {/* Recommended AI Steps Box */}
                  <div className="mt-4 rounded-xl bg-slate-900/90 p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" /> AI Recommended Action: {anom.aiRecommendedAction.summary}
                      </span>
                      <span className="text-xs font-mono text-emerald-400 font-bold">
                        Est. Impact: {anom.aiRecommendedAction.impactExpected}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {anom.aiRecommendedAction.steps.map((step, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AURA AI Copilot & Multilingual Broadcast Sandbox */}
        <div className="space-y-4">
          <div className="glass-panel p-5 border border-cyan-500/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-400" />
                <h3 className="font-heading font-bold text-white">AURA DECISION COPILOT</h3>
              </div>
              <span className="badge badge-cyan">GENAI ENGINE</span>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Ask AURA to simulate crowd interventions, generate multilingual emergency broadcasts, or re-balance transit schedules.
            </p>

            {/* Quick Preset Buttons */}
            <div className="space-y-2 mb-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                ONE-CLICK SCENARIO SIMULATIONS:
              </span>
              {presetQueries.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRunAiCopilot(item.prompt)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 text-xs text-slate-200 transition flex items-center justify-between group"
                >
                  <span className="truncate pr-2 font-medium">{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-cyan-400 group-hover:translate-x-0.5 transition" />
                </button>
              ))}
            </div>

            {/* Custom Natural Language Prompt Input */}
            <div className="space-y-3">
              <textarea
                rows={3}
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Type operational instruction or scenario query..."
                className="w-full rounded-xl bg-slate-900/90 border border-white/15 p-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                onClick={() => handleRunAiCopilot()}
                disabled={isSynthesizing || !customPrompt}
                className="btn-primary w-full justify-center disabled:opacity-50"
              >
                {isSynthesizing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>SYNTHESIZING PROTOCOL...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>GENERATE OPERATIONAL PROTOCOL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Resolution Result Card */}
          {aiResolution && (
            <div className="glass-panel p-5 border-2 border-cyan-400 animate-fadeIn">
              <div className="flex items-center justify-between mb-3">
                <span className="badge badge-gold font-mono">{aiResolution.actionCode}</span>
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  AI Confidence: {aiResolution.confidence}
                </span>
              </div>

              <h4 className="font-bold text-white text-base mb-1">{aiResolution.title}</h4>
              <p className="text-xs text-slate-300 mb-4">{aiResolution.summary}</p>

              {/* Steps */}
              <div className="space-y-2 mb-4">
                <span className="text-xs font-bold text-cyan-300 uppercase block">MULTI-DEPARTMENT ACTION PLAN:</span>
                {aiResolution.steps.map((s, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-slate-900/80 border border-white/10 text-xs">
                    <span className="font-bold text-amber-400">{s.department}: </span>
                    <span className="text-slate-200">{s.action}</span>
                  </div>
                ))}
              </div>

              {/* Multilingual Live PA Broadcast Output */}
              {aiResolution.multilingualBroadcasts && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 uppercase flex items-center gap-1.5">
                      <Volume2 className="h-3.5 w-3.5" /> Multilingual PA Broadcast Script:
                    </span>
                    <button
                      onClick={() => {
                        const broadcast = aiResolution.multilingualBroadcasts.find(b => b.lang === activeLangTab);
                        if (broadcast) speakAnnouncement(broadcast.text, activeLangTab);
                      }}
                      className="btn-secondary py-1 px-2.5 text-xs text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/10 flex items-center gap-1.5"
                    >
                      <Volume2 className="h-3 w-3 text-cyan-400 animate-pulse" />
                      <span>Play Broadcast Audio</span>
                    </button>
                  </div>

                  {/* Language Selector Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {aiResolution.multilingualBroadcasts.map((b) => (
                      <button
                        key={b.lang}
                        onClick={() => setActiveLangTab(b.lang)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                          activeLangTab === b.lang
                            ? 'bg-cyan-500 text-slate-950 font-bold'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {b.lang.split(' ')[0]}
                      </button>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-cyan-500/40 text-xs text-cyan-100 font-mono italic">
                    "{aiResolution.multilingualBroadcasts.find(b => b.lang === activeLangTab)?.text}"
                  </div>
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-emerald-400 font-semibold">
                  {aiResolution.projectedResult}
                </span>
                <button
                  onClick={() => handleDispatchResolution(aiResolution)}
                  disabled={dispatchedActions.includes(aiResolution.actionCode)}
                  className="btn-gold py-1.5 px-3 text-xs"
                >
                  {dispatchedActions.includes(aiResolution.actionCode) ? 'DISPATCHED' : 'DISPATCH NOW'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
