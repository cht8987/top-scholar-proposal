import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/proposalData';
import { Calendar, CheckCircle2, ShieldAlert, Flag } from 'lucide-react';

export const RoadmapTimeline: React.FC = () => {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState<number>(0);
  const activePhase = ROADMAP_PHASES[selectedPhaseIdx];

  return (
    <div className="space-y-6">
      {/* Timeline Steps Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {ROADMAP_PHASES.map((p, idx) => {
          const isActive = idx === selectedPhaseIdx;
          return (
            <button
              key={p.phase}
              onClick={() => setSelectedPhaseIdx(idx)}
              className={`p-4 rounded-2xl text-left border transition-all relative overflow-hidden ${
                isActive
                  ? 'bg-slate-800 border-sky-500 shadow-lg shadow-sky-500/20'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-emerald-400" />
              )}
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                  isActive ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {p.phase}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{p.timeframe}</span>
              </div>
              <h4 className="font-bold text-white text-xs line-clamp-1">{p.title}</h4>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{p.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Phase Details Card */}
      <div className="glass-card p-6 rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/30">
                {activePhase.phase}
              </span>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {activePhase.timeframe}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-white mt-1">{activePhase.title}</h3>
            <p className="text-xs text-slate-300">{activePhase.subtitle}</p>
          </div>

          <div className="flex items-center space-x-2 text-xs bg-rose-500/10 text-rose-300 border border-rose-500/30 px-3 py-1.5 rounded-xl">
            <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            <span>风控关卡: {activePhase.riskManagement}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Objectives */}
          <div>
            <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Flag className="w-4 h-4" /> 本阶段核心目标 (Objectives)
            </h4>
            <ul className="space-y-2.5">
              {activePhase.objectives.map((obj, i) => (
                <li key={i} className="flex items-start space-x-2.5 text-xs text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deliverables */}
          <div>
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> 交付产出物 (Deliverables)
            </h4>
            <div className="space-y-2.5">
              {activePhase.deliverables.map((del, i) => (
                <div key={i} className="flex items-center space-x-3 p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-[10px]">
                    0{i + 1}
                  </span>
                  <span className="font-semibold">{del}</span>
                </div>
              ))}
            </div>

            {/* Three Rules of Presentation Reassurance */}
            <div className="mt-6 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
              <span className="text-sky-300 font-bold block text-[11px]">🛡️ 给 Alex / Aaron / Ying Lin 的三条定心丸法则:</span>
              <p className="text-slate-400 text-[11px]">
                1. 没有任何强制的新流程，全部依据培训文档原有 SOP 落地。<br />
                2. 阶段 0 拿到基线前不吹嘘任何虚幻数字；阶段 1 上线保留人工确认阀门。<br />
                3. 数据资产私有化存储，随时拥有自主权。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
