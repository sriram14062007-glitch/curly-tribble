import React, { useState } from 'react';
import {
  Navigation,
  Globe,
  MessageSquare,
  Sparkles,
  Send,
  Coffee,
  HeartHandshake,
  MapPin,
  Clock,
  CheckCircle2,
  Accessibility,
  Volume2,
  ShieldCheck,
  ArrowRight,
  Smile
} from 'lucide-react';
import { generateFanConciergeResponse } from '../../services/genAiEngine';
import { speakAnnouncement } from '../../utils/speech';
import LogicTraceBadge from '../common/LogicTraceBadge';

export default function FanNexusView({ stadium }) {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [stepFreeOnly, setStepFreeOnly] = useState(false);
  const [sensoryCalmOnly, setSensoryCalmOnly] = useState(false);
  const [startPoint, setStartPoint] = useState('Gate D - West ADA & VIP Portal');
  const [destination, setDestination] = useState('Section 112 (Lower Concourse Ring)');

  // Chat Concierge State
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text: 'Welcome to AURA 2026! I am your real-time GenAI matchday assistant. How can I help you navigate the stadium, translate languages, order express concessions, or arrange accessibility support today?',
      category: 'Concierge Ready',
      routeHighlight: 'All gates operational. MetLife Stadium telemetry normal.'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAiReplying, setIsAiReplying] = useState(false);

  const languages = [
    { code: 'English', label: 'English 🇺🇸' },
    { code: 'Spanish', label: 'Español 🇲🇽' },
    { code: 'French', label: 'Français 🇫🇷' },
    { code: 'Portuguese', label: 'Português 🇧🇷' },
    { code: 'Arabic', label: 'العربية 🇸🇦' },
    { code: 'German', label: 'Deutsch 🇩🇪' }
  ];

  const presetQuestions = [
    {
      en: 'Step-free wheelchair route to Section 112 from Gate D?',
      es: '¿Ruta sin escaleras para silla de ruedas al Sector 112 desde Puerta D?'
    },
    {
      en: 'Where is the shortest wait time for food and drinks near me?',
      es: '¿Dónde está la fila más corta para comida y bebida cerca de mi asiento?'
    },
    {
      en: 'What is the fastest zero-emission Metro exit route after the match?',
      es: '¿Cuál es la ruta de salida de Metro más rápida después del partido?'
    }
  ];

  const handleSendMessage = async (customText) => {
    const query = customText || inputMessage;
    if (!query) return;

    const userMsg = { sender: 'user', text: query };
    setChatMessages(prev => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setIsAiReplying(true);

    try {
      const response = await generateFanConciergeResponse(query, {
        language: selectedLanguage,
        stepFreeOnly,
        sensoryCalmOnly
      });
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: response.reply,
          category: response.category,
          routeHighlight: response.routeHighlight,
          recommendedAction: response.recommendedAction,
          decisionTrace: response.decisionTrace
        }
      ]);
    } finally {
      setIsAiReplying(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Experience Banner */}
      <div className="glass-panel p-6 border-l-4 border-l-amber-400 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">FAN NEXUS & ACCESSIBILITY OS</span>
            <span className="text-xs text-slate-400 font-mono">STADIUM TELEMETRY CONNECTED</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-white mt-1">
            Welcome to {stadium.name}
          </h2>
          <p className="text-sm text-slate-300">
            {stadium.currentMatch.homeTeam.flag} {stadium.currentMatch.homeTeam.name} vs {stadium.currentMatch.awayTeam.name} {stadium.currentMatch.awayTeam.flag} // Kickoff at {stadium.currentMatch.kickoffTime}
          </p>
        </div>

        {/* Multilingual Translator Selector */}
        <div className="flex items-center gap-3 bg-slate-900/90 p-2.5 rounded-xl border border-white/10">
          <Globe className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-bold text-slate-300">AI LANGUAGE:</span>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-slate-800 text-cyan-300 font-bold text-xs rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: AI Wayfinder & Accessibility Route Planner */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-5 border border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="h-5 w-5 text-cyan-400" />
                <h3 className="font-heading font-bold text-white">LIVE ROUTE & WAYFINDER AI</h3>
              </div>
              <span className="badge badge-cyan">CROWD-AVOIDANCE</span>
            </div>

            {/* Accessibility & Sensory Toggles */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setStepFreeOnly(!stepFreeOnly)}
                className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                  stepFreeOnly
                    ? 'bg-cyan-500/20 border-cyan-400 text-white'
                    : 'bg-slate-900/60 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Accessibility className="h-4 w-4 text-cyan-400" />
                  <span className="text-xs font-bold">100% Step-Free ADA</span>
                </div>
                <div className={`h-2.5 w-2.5 rounded-full ${stepFreeOnly ? 'bg-cyan-400' : 'bg-slate-700'}`} />
              </button>

              <button
                onClick={() => setSensoryCalmOnly(!sensoryCalmOnly)}
                className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                  sensoryCalmOnly
                    ? 'bg-purple-500/20 border-purple-400 text-white'
                    : 'bg-slate-900/60 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Smile className="h-4 w-4 text-purple-400" />
                  <span className="text-xs font-bold">Sensory Quiet Route</span>
                </div>
                <div className={`h-2.5 w-2.5 rounded-full ${sensoryCalmOnly ? 'bg-purple-400' : 'bg-slate-700'}`} />
              </button>
            </div>

            {/* Route Selector */}
            <div className="space-y-3 pt-2">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  STARTING LOCATION:
                </label>
                <select
                  value={startPoint}
                  onChange={(e) => setStartPoint(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option>Gate D - West ADA & VIP Portal</option>
                  <option>Gate A - Pepsi Plaza Entry</option>
                  <option>Gate C - Verizon East Turnstiles</option>
                  <option>Meadowlands Rail Station & Green Shuttle Hub</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  DESTINATION SECTOR / SUITE:
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option>Section 112 (Lower Concourse Ring)</option>
                  <option>Section 204 (Mid Ring Accessibility Suite)</option>
                  <option>Sensory Calm Room & Quiet Pod North</option>
                  <option>Express Concessions Bay 114</option>
                </select>
              </div>
            </div>

            {/* Dynamic AI Route Output Box */}
            <div className="rounded-xl bg-slate-900/90 p-4 border border-cyan-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" /> AI OPTIMIZED NAVIGATION ROUTE
                </span>
                <span className="badge badge-emerald font-mono">3.8 MIN WALK</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px]">1</span>
                  <span className="text-slate-200">Enter via <strong className="text-white">{startPoint.split(' - ')[0]}</strong> (Express Turnstile #04 open).</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px]">2</span>
                  <span className="text-slate-200">
                    {stepFreeOnly
                      ? 'Take South Elevator S2 to Concourse Level 1 (100% Step-Free ADA).'
                      : 'Take West Escalator Bank to Concourse Level 1.'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px]">3</span>
                  <span className="text-slate-200">Arrive at <strong className="text-emerald-400">{destination}</strong>. Crowd density currently 41% (Optimal).</span>
                </div>
              </div>

              {sensoryCalmOnly && (
                <div className="p-2.5 rounded-lg bg-purple-950/50 border border-purple-500/30 text-xs text-purple-200 flex items-center gap-2">
                  <Smile className="h-4 w-4 shrink-0 text-purple-400" />
                  <span>Acoustic quiet corridor active (~38 dB). Avoids pre-match pyrotechnics zone.</span>
                </div>
              )}
            </div>
          </div>

          {/* Express Food & Beverage Smart Queue Card */}
          <div className="glass-panel p-5 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Coffee className="h-5 w-5 text-amber-400" />
                <h3 className="font-heading font-bold text-white">EXPRESS SMART CONCESSIONS</h3>
              </div>
              <span className="badge badge-gold">NO QUEUE</span>
            </div>
            <p className="text-xs text-slate-300">
              AI pre-orders direct your pickup to Bay 114 Express Lockers near Section 112. Save 15% carbon discount!
            </p>
            <button
              onClick={() => handleSendMessage('Where is the shortest wait time for food and drinks near me?')}
              className="btn-gold w-full justify-center text-xs"
            >
              <Coffee className="h-4 w-4" />
              <span>ORDER EXPRESS PICKUP AT BAY 114 (1 MIN WAIT)</span>
            </button>
          </div>
        </div>

        {/* Right Column: Multilingual GenAI Matchday Concierge Chat */}
        <div className="lg:col-span-7 flex flex-col glass-panel border border-white/10 h-[620px]">
          {/* Chat Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-cyan-500/30">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-base">
                  AURA MULTILINGUAL FAN COPILOT
                </h3>
                <p className="text-xs text-slate-400">
                  Translating & answering live in <strong className="text-cyan-400">{selectedLanguage}</strong>
                </p>
              </div>
            </div>
            <span className="badge badge-cyan font-mono">ONLINE</span>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                    msg.sender === 'user'
                      ? 'bg-cyan-500 text-slate-950 font-medium rounded-br-none shadow-lg shadow-cyan-500/20'
                      : 'bg-slate-900/90 text-slate-100 border border-white/10 rounded-bl-none shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="leading-relaxed">{msg.text}</p>
                    {msg.sender === 'ai' && (
                      <button
                        onClick={() => speakAnnouncement(msg.text, selectedLanguage)}
                        className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-cyan-500/20 text-cyan-400 shrink-0"
                        title="Listen to AI answer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Explainable AI Decision Trace Card */}
                  {msg.sender === 'ai' && msg.decisionTrace && (
                    <LogicTraceBadge trace={msg.decisionTrace} />
                  )}

                  {/* AI Metadata & Recommendation Cards inside Chat */}
                  {msg.sender === 'ai' && msg.routeHighlight && (
                    <div className="mt-3 pt-3 border-t border-white/10 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">TELEMETRY ROUTE:</span>
                        <span className="font-mono font-bold text-cyan-300">{msg.routeHighlight}</span>
                      </div>
                      {msg.recommendedAction && (
                        <div className="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{msg.recommendedAction}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isAiReplying && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-900/90 border border-white/10 w-fit">
                <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" />
                <span className="text-xs text-slate-300 font-mono">AURA is translating & checking stadium telemetry...</span>
              </div>
            )}
          </div>

          {/* Preset Question Pills */}
          <div className="px-4 py-2 border-t border-white/5 bg-slate-900/40 flex flex-wrap gap-2">
            {presetQuestions.map((q, idx) => {
              const label = selectedLanguage === 'Spanish' ? q.es : q.en;
              return (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(label)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 text-xs text-slate-200 transition"
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 border-t border-white/10 bg-slate-900/80 rounded-b-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={`Ask in ${selectedLanguage} (e.g. step-free route, food wait time, sensory room)...`}
                className="flex-1 rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isAiReplying}
                className="btn-primary shrink-0 py-3 px-5 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
