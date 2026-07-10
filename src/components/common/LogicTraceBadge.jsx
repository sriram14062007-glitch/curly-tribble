import React from 'react';
import { Cpu, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function LogicTraceBadge({ trace }) {
  if (!trace) return null;

  return (
    <div className="mt-3 rounded-xl bg-slate-950/80 border border-cyan-500/30 p-3 text-xs font-mono shadow-inner animate-fadeIn">
      <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
        <span className="flex items-center gap-1.5 font-bold text-cyan-400 uppercase tracking-wider">
          <Cpu className="h-3.5 w-3.5 text-cyan-400" />
          AURA CONTEXTUAL DECISION TRACE
        </span>
        <span className="badge badge-emerald py-0.5 px-2 text-[10px]">
          RULE EVALUATED
        </span>
      </div>
      <div className="space-y-1.5 text-slate-300">
        {trace.rulesApplied && trace.rulesApplied.map((rule, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
            <span>{rule}</span>
          </div>
        ))}
        {trace.telemetrySource && (
          <div className="pt-1 text-[11px] text-slate-400 italic">
            Sensor Source: <strong className="text-cyan-300">{trace.telemetrySource}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
