import React from 'react';
import { DepartmentGraphView } from './DepartmentGraphView';
import { SystemsGrid } from './SystemsGrid';
import { RoiCalculator } from './RoiCalculator';
import { RoadmapTimeline } from './RoadmapTimeline';
import { Sparkles } from 'lucide-react';

interface ScrollViewProps {
  activeLens: 'alex' | 'aaron' | 'yingLin';
}

export const ScrollView: React.FC<ScrollViewProps> = ({ activeLens }) => {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-16 py-10">
      
      {/* SECTION 1: HERO */}
      <section className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>TOP SCHOLAR 战略提案长卷</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
          把我们已经写好的 SOP<br />
          <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
            编译成系统会自动运行的底层引擎
          </span>
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          这份提案没有一个新流程。全部是我们已经在做的事。核心目标是把手工业阶段的重复搬运，编译成工业级自动化的后台系统。
        </p>
      </section>

      {/* SECTION 2: DEPARTMENT MANUAL GRAPHS */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <span className="text-xs font-mono font-bold text-sky-400">第一部分 · 现状分析</span>
          <h2 className="text-2xl font-black text-white">1. Top Scholar 现状：各个部门的手动 Flowchart Graph</h2>
          <p className="text-xs text-slate-400">对比各部门「手动现状 (AS-IS)」与「编译自动化后 (TO-BE)」流程图与瓶颈</p>
        </div>
        <DepartmentGraphView />
      </section>

      {/* SECTION 3: EXPECTED OUTCOMES */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <span className="text-xs font-mono font-bold text-emerald-400">第二部分 · 变革效果</span>
          <h2 className="text-2xl font-black text-white">2. 我们可以做到什么样的程度与成效？</h2>
          <p className="text-xs text-slate-400">大白话说明关键部门效率跃升硬指标：</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-sky-500/30">
            <h3 className="font-bold text-white text-base mb-2">📞 客服与追单</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              节省 70%+ 重复复制粘贴时间，SOP 7 日追单全自动精确触发，零遗漏。
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-emerald-500/30">
            <h3 className="font-bold text-white text-base mb-2">🏫 教务与考勤</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              450+ 人直播课考勤 0 秒抓取，自动计算红黄绿灯报警，节省 1.7 个全职统计人力。
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-purple-500/30">
            <h3 className="font-bold text-white text-base mb-2">📢 营销 Batch ROI</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              全闭环追踪 Meta Ad ID 到正课 RM 2,980 学费归因，知晓每分广告费真实产出。
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: 6 SYSTEMS */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <span className="text-xs font-mono font-bold text-sky-400">第三部分 · 规划系统</span>
          <h2 className="text-2xl font-black text-white">3. 需要建设的 6 大系统项目 (P1 – P6)</h2>
        </div>
        <SystemsGrid activeLens={activeLens} />
      </section>

      {/* SECTION 5: ROI CALCULATOR */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <span className="text-xs font-mono font-bold text-emerald-400">第四部分 · 动态计算</span>
          <h2 className="text-2xl font-black text-white">4. 动态工时与价值释放推演计算器</h2>
        </div>
        <RoiCalculator />
      </section>

      {/* SECTION 6: ROADMAP */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <span className="text-xs font-mono font-bold text-purple-400">第五部分 · 实施路线图</span>
          <h2 className="text-2xl font-black text-white">5. 90 - 180 - 365 实施策划与风控保障</h2>
        </div>
        <RoadmapTimeline />
      </section>

    </div>
  );
};
