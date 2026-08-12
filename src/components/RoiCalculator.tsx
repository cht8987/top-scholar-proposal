import React, { useState } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [studentCount, setStudentCount] = useState<number>(2000);
  const [csStaffCount, setCsStaffCount] = useState<number>(5);
  const [hourlyWage, setHourlyWage] = useState<number>(25); // RM 25/hr estimate

  // Calculations:
  // Manual student tracking takes 2 mins per student per week = 2000 * 2 / 60 = 66.7 hours/week
  const manualTrackingHoursWeekly = Math.round((studentCount * 2) / 60);
  const manualTrackingHoursYearly = manualTrackingHoursWeekly * 52;
  const trackingCostSavedYearly = Math.round(manualTrackingHoursYearly * hourlyWage);

  // CS repetitive messaging: saving 10 hrs/week per staff
  const csHoursSavedWeekly = csStaffCount * 10;
  const csCostSavedYearly = Math.round(csHoursSavedWeekly * 52 * hourlyWage);

  const totalHoursSavedYearly = manualTrackingHoursYearly + (csHoursSavedWeekly * 52);
  const totalCostSavedYearly = trackingCostSavedYearly + csCostSavedYearly;

  return (
    <div className="glass-card p-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
            <Sparkles className="w-4 h-4" /> 动态 ROI 释放与工时推演 (ROI Simulator)
          </div>
          <h3 className="text-lg font-extrabold text-white">用真实规模推演：系统编译能帮我们省下多少资源？</h3>
        </div>
        <div className="text-xs text-slate-400 max-w-sm">
          基于公司现有 2,000+ 学员规模与 7 个交付团队的 SOP 耗时基线做估算。
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950/80 p-5 rounded-xl border border-slate-800">
        <div>
          <label className="text-xs font-semibold text-slate-300 flex justify-between mb-2">
            <span>在读学员数量 (Student Base):</span>
            <span className="text-sky-400 font-bold font-mono">{studentCount.toLocaleString()} 人</span>
          </label>
          <input
            type="range"
            min="500"
            max="10000"
            step="250"
            value={studentCount}
            onChange={(e) => setStudentCount(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>500 人</span>
            <span>5,000 人</span>
            <span>10,000 人</span>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 flex justify-between mb-2">
            <span>客服与销售团队人数:</span>
            <span className="text-emerald-400 font-bold font-mono">{csStaffCount} 人</span>
          </label>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={csStaffCount}
            onChange={(e) => setCsStaffCount(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>1 人</span>
            <span>10 人</span>
            <span>20 人</span>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 flex justify-between mb-2">
            <span>平均时薪估计 (Hourly Wage Rate):</span>
            <span className="text-amber-400 font-bold font-mono">RM {hourlyWage}/hr</span>
          </label>
          <input
            type="range"
            min="15"
            max="60"
            step="5"
            value={hourlyWage}
            onChange={(e) => setHourlyWage(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>RM 15</span>
            <span>RM 35</span>
            <span>RM 60</span>
          </div>
        </div>
      </div>

      {/* Outcome Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
          <span className="text-[11px] text-slate-400 font-medium">每周省下的手动作业工时</span>
          <div className="my-2">
            <span className="text-2xl font-black text-rose-400 font-mono">
              {manualTrackingHoursWeekly}
            </span>
            <span className="text-xs text-slate-400 ml-1">小时/周</span>
          </div>
          <span className="text-[10px] text-rose-300/80">相当于 {(manualTrackingHoursWeekly / 40).toFixed(1)} 个全职人力 (FTE)</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
          <span className="text-[11px] text-slate-400 font-medium">每周省下的机械客服追单工时</span>
          <div className="my-2">
            <span className="text-2xl font-black text-sky-400 font-mono">
              {csHoursSavedWeekly}
            </span>
            <span className="text-xs text-slate-400 ml-1">小时/周</span>
          </div>
          <span className="text-[10px] text-sky-300/80">释放时间转向深度接单转化</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
          <span className="text-[11px] text-slate-400 font-medium">每年全公司省下的总时间</span>
          <div className="my-2">
            <span className="text-2xl font-black text-emerald-400 font-mono">
              {totalHoursSavedYearly.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 ml-1">小时/年</span>
          </div>
          <span className="text-[10px] text-emerald-300/80">零死角自动跑完 100% SOP</span>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/50 flex flex-col justify-between">
          <span className="text-[11px] text-emerald-300 font-bold">估算年度价值释放金额</span>
          <div className="my-2">
            <span className="text-2xl font-black text-amber-300 font-mono">
              RM {totalCostSavedYearly.toLocaleString()}
            </span>
            <span className="text-xs text-amber-300/80 ml-1">/年</span>
          </div>
          <span className="text-[10px] text-slate-300">把同样的人力产出放大 3 倍</span>
        </div>

      </div>

      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center space-x-2 text-xs text-slate-400">
        <AlertCircle className="w-4 h-4 text-sky-400 shrink-0" />
        <span>提示： Phase 0 将抓取过往 3 个月的真实 Meta Ads、Zoom 与 Moodle 数据，把精确数字填入 ROI 基线表中。</span>
      </div>
    </div>
  );
};
