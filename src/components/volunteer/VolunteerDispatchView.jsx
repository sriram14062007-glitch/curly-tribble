import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  HeartPulse,
  BookOpen,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Clock,
  Radio
} from 'lucide-react';

export default function VolunteerDispatchView({ stadium }) {
  const [selectedPlaybook, setSelectedPlaybook] = useState(0);

  const squads = [
    {
      id: 'sq-1',
      name: 'Team Alpha // Bilingual Entry Guides (ES/EN)',
      zone: 'Gate B & Gate C Concourses',
      headcount: 14,
      status: 'Deployed - Active Flow Support',
      lead: 'Mariana G. (Volunteer Supervisor)'
    },
    {
      id: 'sq-2',
      name: 'Team Beta // Sensory & Wheelchair Concierges',
      zone: 'Gate D & Level 2 Calm Suites',
      headcount: 8,
      status: 'On Duty - Step-Free Escort',
      lead: 'David L. (Accessibility Lead)'
    },
    {
      id: 'sq-3',
      name: 'Team Gamma // Rapid Triage First-Aid Assist',
      zone: 'Level 1 Concourse Ring North',
      headcount: 10,
      status: 'Standby - Medical Hub 104',
      lead: 'Dr. Elena S. (Medical Liaison)'
    },
    {
      id: 'sq-4',
      name: 'Team Delta // Green Transit & Eco-Token Stewards',
      zone: 'Meadowlands Rail Station Plaza',
      headcount: 12,
      status: 'Active - Express Exit Guidance',
      lead: 'Carlos R. (Sustainability Coordinator)'
    }
  ];

  const playbooks = [
    {
      title: 'Lost Child / Family Separation Rapid Protocol',
      code: 'SOP-FAM-01',
      category: 'Child Safety & Reunification',
      steps: [
        'Immediately accompany child/guardian to nearest FIFA Information Desk (Level 1 Hub).',
        'Scan child\'s RFID Ticket Wristband with AURA Staff App to locate registered guardian phone number.',
        'Broadcast encrypted silent alert to Team Alpha & Beta concourse stewards.',
        'Offer sensory calm kit if child shows signs of distress.'
      ]
    },
    {
      title: 'Heat Stress / Dehydration Prevention Response',
      code: 'SOP-MED-04',
      category: 'Medical & Wellbeing',
      steps: [
        'Direct fan to shaded Level 1 Concourse lounge or Air-Conditioned Triage Pod.',
        'Provide electrolyte water bottle from Volunteer Triage supply box.',
        'Notify Team Gamma paramedic liaison via AURA radio push if heart rate >120 bpm.'
      ]
    },
    {
      title: 'Multilingual Crowd Re-routing & Turnstile Surge',
      code: 'SOP-FLOW-09',
      category: 'Crowd Flow Management',
      steps: [
        'Hold illuminated bilingual directional signs ("ENTER GATE C / ENTRADA PUERTA C").',
        'Use AURA Staff mobile voice translator to broadcast clear instructions in Spanish, English, or French.',
        'Maintain 3-meter pedestrian clear aisle for wheelchairs and strollers.'
      ]
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="glass-panel p-6 border-l-4 border-l-rose-400 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-rose">FIFA 2026 VOLUNTEER SQUAD COMMAND</span>
            <span className="text-xs text-slate-400 font-mono">44 VOLUNTEERS ON DUTY</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-white mt-1">
            Volunteer & Staff Operational Dispatch
          </h2>
          <p className="text-sm text-slate-300">
            Real-time squad positioning, AI task coordination, and instant mobile SOP playbooks
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/90 px-4 py-3 rounded-2xl border border-rose-500/30">
          <Users className="h-6 w-6 text-rose-400" />
          <div>
            <span className="text-xs text-slate-400 font-bold block">ALL SQUADS CONNECTED</span>
            <span className="font-mono text-sm font-bold text-emerald-400">100% Check-in Rate</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Volunteer Squad Rosters & Live Deployments */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-rose-400" />
              DEPLOYED VOLUNTEER SQUADS
            </h3>
            <span className="badge badge-cyan">4 SQUADS</span>
          </div>

          <div className="space-y-3">
            {squads.map((sq) => (
              <div key={sq.id} className="glass-panel p-4 border border-white/10 hover:border-white/20 transition">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm">{sq.name}</h4>
                    <p className="text-xs text-cyan-300 font-mono mt-0.5 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> Stationed at: {sq.zone}
                    </p>
                  </div>
                  <span className="badge badge-emerald text-[10px]">{sq.status}</span>
                </div>

                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>Lead: <strong className="text-slate-200">{sq.lead}</strong></span>
                  <span className="font-mono text-amber-400 font-bold">{sq.headcount} Volunteers</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: AI Mobile Playbook & SOP Generator */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-amber-400" />
              GENAI INSTANT VOLUNTEER SOP PLAYBOOKS
            </h3>
            <span className="badge badge-gold">AI SYNTHESIZED</span>
          </div>

          <div className="glass-panel p-5 border border-amber-500/30 space-y-4">
            <div className="flex gap-2">
              {playbooks.map((pb, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPlaybook(idx)}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition text-center ${
                    selectedPlaybook === idx
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'bg-slate-900 text-slate-300 border border-white/10 hover:bg-slate-800'
                  }`}
                >
                  {pb.code}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="badge badge-gold font-mono">{playbooks[selectedPlaybook].category}</span>
                <span className="text-xs font-mono text-slate-400">{playbooks[selectedPlaybook].code}</span>
              </div>

              <h4 className="font-bold text-white text-base">
                {playbooks[selectedPlaybook].title}
              </h4>

              <div className="space-y-2 pt-1">
                {playbooks[selectedPlaybook].steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200 p-2 rounded-lg bg-slate-950/60 border border-white/5">
                    <span className="h-5 w-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold shrink-0 text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
