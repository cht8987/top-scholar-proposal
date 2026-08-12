import React, { useState } from 'react';
import { SYSTEM_ITEMS, type SystemItem } from '../data/proposalData';
import { 
  Brain, 
  School, 
  Video, 
  TrendingUp, 
  MessageSquare, 
  Workflow, 
  CheckCircle, 
  ShieldCheck, 
  ArrowUpRight,
  Zap
} from 'lucide-react';

interface SystemsGridProps {
  activeLens: 'alex' | 'aaron' | 'yingLin';
}

const SYSTEM_ICONS: Record<string, React.ReactNode> = {
  P1: <Brain className="w-6 h-6 text-sky-400" />,
  P2: <School className="w-6 h-6 text-emerald-400" />,
  P3: <Video className="w-6 h-6 text-amber-400" />,
  P4: <TrendingUp className="w-6 h-6 text-purple-400" />,
  P5: <MessageSquare className="w-6 h-6 text-rose-400" />,
  P6: <Workflow className="w-6 h-6 text-cyan-400" />,
};

export const SystemsGrid: React.FC<SystemsGridProps> = ({ activeLens }) => {
  const [selectedSystem, setSelectedSystem] = useState<SystemItem | null>(SYSTEM_ITEMS[0]);

  return (
    <div className="space-y-6">
      {/* 6 System Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SYSTEM_ITEMS.map((sys) => {
          const isSelected = selectedSystem?.code === sys.code;
          return (
            <div
              key={sys.code}
              onClick={() => setSelectedSystem(sys)}
              className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                isSelected
                  ? 'bg-slate-800/90 border-sky-500 shadow-xl shadow-sky-500/10 ring-1 ring-sky-500/50'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    {SYSTEM_ICONS[sys.code]}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-sky-400 font-mono tracking-wider">{sys.code}</span>
                    <h3 className="font-bold text-white text-sm">{sys.chineseName}</h3>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  {sys.name}
                </span>
              </div>

              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                {sys.plainEnglishSummary}
              </p>

              {/* Stakeholder Lens Highlight Badge */}
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[11px]">
                <span className="text-slate-400 block font-medium mb-0.5 text-[10px]">
                  💡 给 {activeLens === 'alex' ? 'Alex（CEO）' : activeLens === 'aaron' ? 'Aaron（CFO）' : 'Ying Lin'} 带来的直接好处:
                </span>
                <p className="text-sky-200 font-medium line-clamp-2">
                  {sys.stakeholderBenefits[activeLens]}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-emerald-400 font-medium pt-2 border-t border-slate-800/60">
                <span className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-emerald-400" /> {sys.roiMetric}
                </span>
                <span className="text-slate-400 hover:text-sky-400 flex items-center gap-0.5">
                  查看详情 <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected System Detailed Drawer / Box */}
      {selectedSystem && (
        <div className="glass-card p-6 rounded-2xl border border-sky-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/30">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-sky-500/20 rounded-xl border border-sky-500/30">
                {SYSTEM_ICONS[selectedSystem.code]}
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-sky-400">{selectedSystem.code} · 项目详解</span>
                <h3 className="text-lg font-extrabold text-white">{selectedSystem.chineseName} ({selectedSystem.name})</h3>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> 预期成效: {selectedSystem.roiMetric}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Plain English Summary & Pain Point */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">大白话定位说明</h4>
                <p className="text-xs text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800 leading-relaxed">
                  {selectedSystem.plainEnglishSummary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-1">解决的具体痛点</h4>
                <p className="text-xs text-rose-200/90 bg-rose-950/30 p-3 rounded-xl border border-rose-500/30 leading-relaxed">
                  {selectedSystem.painPointSolved}
                </p>
              </div>
            </div>

            {/* Column 2: Core Features */}
            <div>
              <h4 className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2">系统四大核心功能</h4>
              <ul className="space-y-2">
                {selectedSystem.coreFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-slate-200 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <CheckCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Benefits tailored for all 3 Stakeholders */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">对三位核心负责人的直接价值</h4>
              
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                <span className="font-bold text-sky-300 block mb-0.5">Alex（CEO · 教学与品牌）</span>
                <p className="text-slate-300 text-[11px]">{selectedSystem.stakeholderBenefits.alex}</p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                <span className="font-bold text-emerald-300 block mb-0.5">Aaron（CFO/COO · 钱与运营）</span>
                <p className="text-slate-300 text-[11px]">{selectedSystem.stakeholderBenefits.aaron}</p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                <span className="font-bold text-purple-300 block mb-0.5">Ying Lin（Sales & Marketing）</span>
                <p className="text-slate-300 text-[11px]">{selectedSystem.stakeholderBenefits.yingLin}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
