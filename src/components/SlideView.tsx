import React from 'react';
import { DepartmentGraphView } from './DepartmentGraphView';
import { SystemsGrid } from './SystemsGrid';
import { RoiCalculator } from './RoiCalculator';
import { RoadmapTimeline } from './RoadmapTimeline';
import { STAKEHOLDERS } from '../data/proposalData';
import { 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Quote
} from 'lucide-react';

interface SlideViewProps {
  currentSlide: number;
  setCurrentSlide: (slide: number | ((prev: number) => number)) => void;
  totalSlides: number;
  activeLens: 'alex' | 'aaron' | 'yingLin';
}

export const SlideView: React.FC<SlideViewProps> = ({
  currentSlide,
  setCurrentSlide,
  totalSlides,
  activeLens,
}) => {
  const currentStakeholder = STAKEHOLDERS[activeLens];

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] justify-between max-w-7xl mx-auto p-4 md:p-6">
      
      {/* Top Lens Guidance Bar */}
      <div className="bg-slate-900/90 border border-sky-500/30 p-3 rounded-2xl mb-4 flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center space-x-2">
          <Quote className="w-4 h-4 text-sky-400 shrink-0" />
          <span className="text-slate-300">
            <strong className="text-sky-300">{currentStakeholder.name} ({currentStakeholder.role}) 最关心:</strong>{' '}
            {currentStakeholder.keyMessage}
          </span>
        </div>
        <span className="hidden md:inline-block px-2.5 py-1 bg-sky-500/20 text-sky-300 rounded-lg text-[10px] font-mono border border-sky-500/30 shrink-0">
          按键盘 ← → 翻页
        </span>
      </div>

      {/* Slide Content Area */}
      <div className="flex-1 flex flex-col justify-center">
        
        {/* SLIDE 0: COVER / HOOK */}
        {currentSlide === 0 && (
          <div className="space-y-8 py-8 text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>TOP SCHOLAR 核心战略汇报</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              把我们已经写好的 SOP<br />
              <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                变成系统会自动做的事
              </span>
            </h1>

            <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              「这份提案里没有任何一个新流程。全部是我们已经在做、且做得很棒的事。
              我们不需要推翻重来，只需要把手工业阶段的重复搬运，编译成工业级自动化的后台系统。」
            </p>

            {/* Core Reassurance Chips */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-emerald-400 font-bold text-lg block font-mono">0 新流程</span>
                <span className="text-xs text-slate-400">100% 贴合现有培训 SOP</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-sky-400 font-bold text-lg block font-mono">70%+ 人力释放</span>
                <span className="text-xs text-slate-400">告别数据手动搬运与截图</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-amber-400 font-bold text-lg block font-mono">0 乱花钱</span>
                <span className="text-xs text-slate-400">私有化自建，止损控制</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-purple-400 font-bold text-lg block font-mono">100% 数据主权</span>
                <span className="text-xs text-slate-400">资产完全属于 Top Scholar</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={nextSlide}
                className="px-6 py-3 rounded-xl bg-sky-500 text-white font-bold text-sm hover:bg-sky-400 transition-all shadow-lg shadow-sky-500/25 inline-flex items-center gap-2"
              >
                <span>点击开始汇报 (查看各部门现状)</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* SLIDE 1: DEPARTMENT MANUAL GRAPH (现状) */}
        {currentSlide === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono font-bold text-sky-400">第一幕 · 我看到了什么</span>
                <h2 className="text-xl font-bold text-white">Top Scholar 现状：各个部门的手动 Flowchart Graph</h2>
              </div>
              <span className="text-xs text-slate-400">点击下方各部门选项卡，对比「手动现状」与「自动化效果」</span>
            </div>
            <DepartmentGraphView />
          </div>
        )}

        {/* SLIDE 2: WHAT LEVEL OF OUTCOMES (能够做到什么程度) */}
        {currentSlide === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-400">第二幕 · 变革效果</span>
              <h2 className="text-xl font-bold text-white">我们可以做到什么样的程度与效果？</h2>
              <p className="text-xs text-slate-400">用写人听懂的硬指标，回答三个最核心的成效提升：</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-2xl bg-gradient-to-b from-sky-950/30 to-slate-900 border border-sky-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                  01
                </div>
                <h3 className="font-bold text-white text-base">客服与销售：节省 70%+ 重复发信时间</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  按照 7 日 Follow-up SOP，系统全自动触发 Day 1-7 温柔提醒。客服人员不再是「文字复制粘贴机器」，而是集中 100% 精力在跟意向极高家长的 Booking Call 电话成交。
                </p>
                <div className="p-2.5 rounded-xl bg-slate-950/80 text-[11px] text-sky-300 font-medium">
                  直接结果：零漏跟、零迟跟，养鱼池彻底激活。
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-b from-emerald-950/30 to-slate-900 border border-emerald-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  02
                </div>
                <h3 className="font-bold text-white text-base">教务与老师：100% 自动记考勤与红黄绿灯</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  每次 450+ 人的 Zoom Webinar，课后 5 分钟内精准拿到每位学生的秒级出席数据，自动与 LMS 作业提交对比，每周一全自动算出红黄绿灯报警名单。
                </p>
                <div className="p-2.5 rounded-xl bg-slate-950/80 text-[11px] text-emerald-300 font-medium">
                  直接结果：节省 1.7 人全职统计人力，老师专心给予关怀。
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-b from-purple-950/30 to-slate-900 border border-purple-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                  03
                </div>
                <h3 className="font-bold text-white text-base">数字营销：闭环追踪哪个 Ad Batch 最赚钱</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  广告 Ad ID 与 UTM 标签贯穿 Lead 报名、Zoom 上课与正课 RM 2,980 学费交费，营销团队周报全自动生成，真正看清每一分广告费的投资回报率。
                </p>
                <div className="p-2.5 rounded-xl bg-slate-950/80 text-[11px] text-purple-300 font-medium">
                  直接结果：每周释放 15 小时截图搬数据时间，投放更精准。
                </div>
              </div>

            </div>

            {/* Micro Reassurance Banner */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-slate-300">
                学员体验方面：报名后开号与课程分发耗时从人工 24 小时缩短至 <strong className="text-emerald-400">0 秒实时响应</strong>，彻底解决 3 张 Google Sheet 手工录入冲突。
              </span>
            </div>
          </div>
        )}

        {/* SLIDE 3: FUTURE SYSTEM ECOSYSTEM (往后的体系) */}
        {currentSlide === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-sky-400">第三幕 · 往后的体系</span>
              <h2 className="text-xl font-bold text-white">大白话全景架构：TS-AI-OS 智能操作系统</h2>
              <p className="text-xs text-slate-400">用一张图看懂未来各个核心模块如何像大脑与神经一样协同工作：</p>
            </div>

            {/* Visual Ecosystem Architecture Map */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* TOP: ENTERPRISE BRAIN */}
              <div className="md:col-span-3 p-5 rounded-2xl bg-gradient-to-r from-sky-950/40 via-indigo-950/40 to-slate-900 border border-sky-500/40">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono font-bold text-xs">P1 大脑核心</span>
                  <h3 className="font-bold text-white text-base">企业大脑 (Enterprise Brain) · 100% 结构化全知知识库</h3>
                </div>
                <p className="text-xs text-slate-300 max-w-3xl">
                  存有公司 11 年积累的所有 SOP、答疑话术、课程亮点与价值观。为前端销售、客服、教务与 AI 助手提供统一单一事实来源（Single Source of Truth），彻底告别口径不一。
                </p>
              </div>

              {/* MIDDLE ROW: 4 FUNCTIONAL ENGINES */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono font-bold text-emerald-400 block mb-1">P2 教学前端</span>
                <h4 className="font-bold text-white text-sm mb-1">智慧学校系统 (Modern LMS)</h4>
                <p className="text-xs text-slate-400">极速手机端看课重播、提交作业与家长进度看板。</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono font-bold text-amber-400 block mb-1">P3 考勤桥梁</span>
                <h4 className="font-bold text-white text-sm mb-1">Zoom 直播考勤自动化桥</h4>
                <p className="text-xs text-slate-400">秒级捕获 450+ 人研讨会出席时长，自动发缺席关怀。</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono font-bold text-purple-400 block mb-1">P4 & P5 营销与 CRM</span>
                <h4 className="font-bold text-white text-sm mb-1">营销与 7 日 CRM 追单引擎</h4>
                <p className="text-xs text-slate-400">自动辅佐 Batch 文案 + 自动跑完 7 日 Follow-up 追单。</p>
              </div>

              {/* BOTTOM: AUTOMATION BACKBONE */}
              <div className="md:col-span-3 p-4 rounded-xl bg-slate-950 border border-cyan-500/30 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold">P6 神经骨干</span>
                  <span className="text-slate-200 font-medium">n8n 神经中枢管道：无缝打通 Meta Ads ➔ GHL ➔ WATI ➔ Zoom ➔ LMS ➔ Stripe ➔ 中央数据库</span>
                </div>
                <span className="text-emerald-400 font-mono font-bold text-[11px]">100% 私有化安全部署</span>
              </div>

            </div>
          </div>
        )}

        {/* SLIDE 4: 6 SYSTEMS DEEP DIVE (需要做的系统) */}
        {currentSlide === 4 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono font-bold text-sky-400">第四幕 · 需要做的系统</span>
                <h2 className="text-xl font-bold text-white">具体需要建设的 6 大系统项目 (P1 – P6)</h2>
              </div>
              <span className="text-xs text-slate-400">点击项目卡片查看大白话功能与对您的直接价值</span>
            </div>
            <SystemsGrid activeLens={activeLens} />
          </div>
        )}

        {/* SLIDE 5: ROI SIMULATOR (工时推演) */}
        {currentSlide === 5 && (
          <div className="space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-400">第五幕 · 收益计算</span>
              <h2 className="text-xl font-bold text-white">真实数据推演：能帮公司节省多少工时与金钱？</h2>
            </div>
            <RoiCalculator />
          </div>
        )}

        {/* SLIDE 6: EXECUTION ROADMAP & SAFETY GUARANTEES (策划与路线图) */}
        {currentSlide === 6 && (
          <div className="space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-sky-400">第六幕 · 策划路线图</span>
              <h2 className="text-xl font-bold text-white">90 - 180 - 365 策划与安全止损保障</h2>
            </div>
            <RoadmapTimeline />
          </div>
        )}

      </div>

      {/* Navigation Footer Controls */}
      <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            currentSlide === 0
              ? 'opacity-40 cursor-not-allowed bg-slate-900 text-slate-600'
              : 'bg-slate-800 text-white hover:bg-slate-700'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>上一页 (Prev)</span>
        </button>

        {/* Slide Progress Dots */}
        <div className="flex items-center space-x-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide
                  ? 'w-8 bg-sky-500'
                  : 'w-2 bg-slate-700 hover:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            currentSlide === totalSlides - 1
              ? 'opacity-40 cursor-not-allowed bg-slate-900 text-slate-600'
              : 'bg-sky-500 text-white hover:bg-sky-400 shadow-md shadow-sky-500/20'
          }`}
        >
          <span>下一页 (Next)</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
