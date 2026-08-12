import React from 'react';
import { Presentation, BookOpen, Users, Maximize2, Sparkles, ChevronRight } from 'lucide-react';
import { STAKEHOLDERS } from '../data/proposalData';

interface NavbarProps {
  viewMode: 'deck' | 'scroll';
  setViewMode: (mode: 'deck' | 'scroll') => void;
  activeLens: 'alex' | 'aaron' | 'yingLin';
  setActiveLens: (lens: 'alex' | 'aaron' | 'yingLin') => void;
  currentSlide: number;
  totalSlides: number;
  onToggleFullscreen?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  setViewMode,
  activeLens,
  setActiveLens,
  currentSlide,
  totalSlides,
  onToggleFullscreen,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 text-white transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 p-2 rounded-xl text-white shadow-lg shadow-sky-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-sky-100 to-sky-400 bg-clip-text text-transparent">
                TOP SCHOLAR
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-medium border border-sky-500/30">
                TS-AI-OS Proposal
              </span>
            </div>
            <p className="text-xs text-slate-400">把已有的 SOP 编译成系统自动运行 · 执行提案演示</p>
          </div>
        </div>

        {/* Audience / Stakeholder Lens Selector */}
        <div className="flex items-center bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 px-2 flex items-center gap-1 font-medium">
            <Users className="w-3.5 h-3.5" /> 汇报视角:
          </span>
          {(['alex', 'aaron', 'yingLin'] as const).map((lens) => (
            <button
              key={lens}
              onClick={() => setActiveLens(lens)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeLens === lens
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {STAKEHOLDERS[lens].name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* View Controls & Fullscreen */}
        <div className="flex items-center space-x-3">
          {/* Deck vs Scroll Switcher */}
          <div className="bg-slate-900/80 p-1 rounded-xl border border-slate-800 flex items-center">
            <button
              onClick={() => setViewMode('deck')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'deck'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>演示模式</span>
            </button>
            <button
              onClick={() => setViewMode('scroll')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'scroll'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>长卷阅览</span>
            </button>
          </div>

          {/* Slide Indicator in Deck Mode */}
          {viewMode === 'deck' && (
            <span className="text-xs px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700 font-mono">
              {currentSlide + 1} / {totalSlides}
            </span>
          )}

          {/* Fullscreen Button */}
          {onToggleFullscreen && (
            <button
              onClick={onToggleFullscreen}
              title="全屏演示"
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          {/* Link to Knowledge Base Hub */}
          <a
            href="http://localhost:5174"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-xs px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-all font-medium"
          >
            <span>公司资料库</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
