import React from 'react';
import {
  Navigation,
  Radio,
  Leaf,
  Users,
  Sparkles,
  X,
  ArrowRight,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';

export default function WelcomeRoleModal({ isOpen, onClose, onSelectPersona }) {
  if (!isOpen) return null;

  const roles = [
    {
      id: 'fan',
      title: 'Matchday Fan & Attendee',
      badge: 'MOST POPULAR',
      badgeColor: 'gold',
      description: 'Navigate the stadium step-by-step, find the shortest food lines, get 12-language live translation, and request step-free wheelchair routes.',
      icon: Navigation,
      colorClass: 'border-amber-500/40 hover:border-amber-400 bg-gradient-to-br from-amber-950/30 to-slate-900/90'
    },
    {
      id: 'operations',
      title: 'Stadium Operations & Command',
      badge: 'STAFF ONLY',
      badgeColor: 'cyan',
      description: 'View live 2D/3D crowd heatmaps, detect queue bottlenecks early, and dispatch AI automated multilingual signage re-routing.',
      icon: Radio,
      colorClass: 'border-cyan-500/40 hover:border-cyan-400 bg-gradient-to-br from-cyan-950/30 to-slate-900/90'
    },
    {
      id: 'sustainability',
      title: 'Green Transit & Eco Rewards',
      badge: 'EARN TOKENS',
      badgeColor: 'emerald',
      description: 'Track zero-emission train & shuttle usage, check carbon savings, and claim AURA Eco-Tokens for official merchandise discounts.',
      icon: Leaf,
      colorClass: 'border-emerald-500/40 hover:border-emerald-400 bg-gradient-to-br from-emerald-950/30 to-slate-900/90'
    },
    {
      id: 'volunteer',
      title: 'Volunteer & Staff Squad Hub',
      badge: 'ON DUTY',
      badgeColor: 'rose',
      description: 'Check your bilingual squad assignment and access instant mobile checklists for lost children, medical triage, or rain delays.',
      icon: Users,
      colorClass: 'border-rose-500/40 hover:border-rose-400 bg-gradient-to-br from-rose-950/30 to-slate-900/90'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-3xl rounded-2xl bg-slate-900 border border-cyan-500/30 shadow-2xl overflow-hidden">
        {/* Decorative Top Glow */}
        <div className="h-2 w-full bg-gradient-to-r from-cyan-500 via-amber-400 to-emerald-400" />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="badge badge-cyan">WELCOME TO FIFA WORLD CUP 2026™</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Who are you visiting as today?
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Select your role below to customize your live stadium experience with tailored AI tools and intuitive guidance.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              title="Close guide"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => {
                    onSelectPersona(role.id);
                    onClose();
                  }}
                  className={`group text-left p-5 rounded-xl border transition-all duration-300 shadow-lg ${role.colorClass} hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-11 w-11 rounded-xl bg-slate-900/80 border border-white/15 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className={`badge badge-${role.badgeColor}`}>
                      {role.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-white text-lg group-hover:text-cyan-300 transition">
                    {role.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {role.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-cyan-400">
                    <span>LAUNCH PORTAL</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer note */}
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              You can switch roles anytime using the top navigation bar.
            </span>
            <button
              onClick={onClose}
              className="text-slate-300 hover:text-white underline font-semibold"
            >
              Skip & explore all features
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
