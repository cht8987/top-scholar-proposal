import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SlideView } from './components/SlideView';
import { ScrollView } from './components/ScrollView';

export function App() {
  const [viewMode, setViewMode] = useState<'deck' | 'scroll'>('deck');
  const [activeLens, setActiveLens] = useState<'alex' | 'aaron' | 'yingLin'>('alex');
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const totalSlides = 7;

  // Keyboard navigation for deck mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'deck') return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, totalSlides]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        activeLens={activeLens}
        setActiveLens={setActiveLens}
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onToggleFullscreen={toggleFullscreen}
      />

      <main className="flex-1">
        {viewMode === 'deck' ? (
          <SlideView
            currentSlide={currentSlide}
            setCurrentSlide={setCurrentSlide}
            totalSlides={totalSlides}
            activeLens={activeLens}
          />
        ) : (
          <ScrollView activeLens={activeLens} />
        )}
      </main>
    </div>
  );
}

export default App;
