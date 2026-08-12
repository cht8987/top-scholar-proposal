import React, { useState } from 'react';
import { DEPARTMENT_GRAPHS } from '../data/proposalData';
import { 
  Megaphone, 
  PhoneCall, 
  Video, 
  Database, 
  GraduationCap, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  Sparkles
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Megaphone: <Megaphone className="w-5 h-5" />,
  PhoneCall: <PhoneCall className="w-5 h-5" />,
  Video: <Video className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
};

export const DepartmentGraphView: React.FC = () => {
  const [activeDeptId, setActiveDeptId] = useState<string>(DEPARTMENT_GRAPHS[0].id);
  const activeDept = DEPARTMENT_GRAPHS.find((d) => d.id === activeDeptId) || DEPARTMENT_GRAPHS[0];

  return (
    <div className="space-y-6">
      {/* Department Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 bg-slate-900/60 p-2 rounded-2xl border border-slate-800">
        {DEPARTMENT_GRAPHS.map((dept) => {
          const isActive = dept.id === activeDeptId;
          return (
            <button
              key={dept.id}
              onClick={() => setActiveDeptId(dept.id)}
              className={`flex items-center space-x-2.5 p-3 rounded-xl text-left transition-all ${
                isActive
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30 font-semibold'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${isActive ? 'bg-white/20' : 'bg-slate-800 text-sky-400'}`}>
                {ICON_MAP[dept.iconName]}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs truncate font-medium">{dept.name.split(' ')[0]}</p>
                <p className="text-[10px] opacity-75 truncate">{dept.lead.split(' ')[0]}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Department Header Summary */}
      <div className="glass-card p-5 rounded-2xl border border-slate-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
            {ICON_MAP[activeDept.iconName]}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>{activeDept.name}</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-normal">
                主责人: {activeDept.lead}
              </span>
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">{activeDept.asIsDescription}</p>
          </div>
        </div>

        {/* Quick Impact Stats */}
        <div className="flex items-center space-x-4 bg-slate-900/90 px-4 py-2.5 rounded-xl border border-slate-800 shrink-0">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">每周手工耗时</span>
            <span className="text-sm font-bold text-rose-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {activeDept.asIsHoursSpentWeekly} 小时/周
            </span>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">预期释放效率</span>
            <span className="text-sm font-extrabold text-emerald-400 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +{activeDept.timeSavedPercent}% 提升
            </span>
          </div>
        </div>
      </div>

      {/* Side-by-Side Flow Comparison: AS-IS Manual vs TO-BE Automated */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* AS-IS MANUAL GRAPH CARD */}
        <div className="bg-gradient-to-b from-rose-950/20 to-slate-900/80 p-5 rounded-2xl border border-rose-500/30 relative">
          <div className="flex items-center justify-between mb-4 border-b border-rose-500/20 pb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <h4 className="font-bold text-rose-200 text-sm tracking-wide">🔴 现状：100% 依赖人工的手动流程 (AS-IS)</h4>
            </div>
            <span className="text-xs px-2 py-0.5 bg-rose-500/20 text-rose-300 rounded border border-rose-500/30 font-mono">
              高耗能 · 易遗漏
            </span>
          </div>

          {/* AS-IS Flow Steps */}
          <div className="space-y-3">
            {activeDept.asIsFlowSteps.map((step, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  step.isPainPoint ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'bg-slate-800 text-slate-400'
                }`}>
                  {idx + 1}
                </div>
                <div className={`p-3 rounded-xl flex-1 text-xs transition-all ${
                  step.isPainPoint ? 'bg-rose-950/40 border border-rose-500/30 text-rose-100' : 'bg-slate-800/60 text-slate-300 border border-slate-700/50'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{step.text}</span>
                    {step.isPainPoint && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-rose-500/20 text-rose-300 rounded flex items-center gap-1 font-semibold">
                        <AlertTriangle className="w-3 h-3" /> 瓶颈
                      </span>
                    )}
                  </div>
                  {step.detail && (
                    <p className="text-[11px] text-rose-300/80 mt-1 italic">⚠️ {step.detail}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottleneck Highlights */}
          <div className="mt-4 pt-3 border-t border-rose-500/20">
            <p className="text-xs font-semibold text-rose-300 mb-2">主要痛苦根源 (Pain Points):</p>
            <ul className="space-y-1 text-xs text-slate-300">
              {activeDept.asIsBottlenecks.map((b, i) => (
                <li key={i} className="flex items-start gap-1.5 text-rose-200/90">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* TO-BE AUTOMATED GRAPH CARD */}
        <div className="bg-gradient-to-b from-emerald-950/20 to-slate-900/80 p-5 rounded-2xl border border-emerald-500/30 relative">
          <div className="flex items-center justify-between mb-4 border-b border-emerald-500/20 pb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <h4 className="font-bold text-emerald-200 text-sm tracking-wide">🟢 变革后：编译为系统自动化的流程 (TO-BE)</h4>
            </div>
            <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30 font-mono">
              零死角 · 极速执行
            </span>
          </div>

          {/* TO-BE Flow Steps */}
          <div className="space-y-3">
            {activeDept.toBeFlowSteps.map((step, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <div className="mt-0.5 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-xs font-bold shrink-0">
                  {idx + 1}
                </div>
                <div className="p-3 rounded-xl flex-1 text-xs bg-emerald-950/30 border border-emerald-500/30 text-emerald-100">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-200">{step.text}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3 h-3" /> 自动触发
                    </span>
                  </div>
                  {step.detail && (
                    <p className="text-[11px] text-emerald-300/80 mt-1">✨ {step.detail}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Key Transformation Outcome Banner */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-900/40 via-sky-900/30 to-slate-900 border border-emerald-500/40">
            <div className="flex items-center space-x-2 text-emerald-300 font-bold text-xs mb-1">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>预期成效 (Impact):</span>
            </div>
            <p className="text-xs text-white font-medium">{activeDept.keyOutcome}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
