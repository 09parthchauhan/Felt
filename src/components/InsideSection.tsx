import { useEffect, useRef, useState } from 'react';
import { HARDWARE_LAYERS } from '../data/feltData';

interface InsideSectionProps {
  isDark: boolean;
}

export function InsideSection({ isDark }: InsideSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateStep = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyOffset = 64; // matches sticky top-16
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight - stickyOffset);

      // Progress from 0 (when section pins at top-16) to 1 (right before un-pinning)
      const raw = (stickyOffset - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);

      const nextIndex = Math.min(
        HARDWARE_LAYERS.length - 1,
        Math.max(0, Math.floor(clamped * HARDWARE_LAYERS.length * 0.999))
      );
      setActiveIndex(nextIndex);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStep);
    };

    updateStep();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToStep = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const stickyOffset = 64;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight - stickyOffset);
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (idx + 0.15) / HARDWARE_LAYERS.length;
    window.scrollTo({
      top: sectionTop - stickyOffset + targetProgress * scrollable,
      behavior: 'smooth',
    });
  };

  const activeLayer = HARDWARE_LAYERS[activeIndex];

  return (
    <section
      id="inside"
      ref={sectionRef}
      className={`relative w-full h-[320vh] border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#161616] border-white/[0.06] text-white'
          : 'bg-[#f4f4ee] border-[#161616]/[0.08] text-[#161616]'
      }`}
    >
      {/* Sticky full-viewport stage: one feature + changing hardware visual at a time */}
      <div className="sticky top-16 h-[calc(100svh-4rem)] w-full px-5 sm:px-8 md:px-12 py-4 sm:py-6 md:py-10 flex flex-col justify-between overflow-hidden">
        {/* Top bar: section label + clickable 01–04 progress indicator */}
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-data text-xs uppercase tracking-[0.16em] text-[#cbe819] bg-[#293000] px-3 py-1.5 rounded-full inline-block">
              Inside the Pod
            </span>
            <span
              className={`hidden md:inline-block text-sm ${
                isDark ? 'text-white/50' : 'text-[#161616]/55'
              }`}
            >
              Scroll to inspect each layer
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {HARDWARE_LAYERS.map((layer, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={layer.code}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  className={`h-8 px-3 rounded-full font-mono-data text-[11px] transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#cbe819] text-[#161616] font-semibold'
                      : isDark
                        ? 'bg-white/[0.06] text-white/55 hover:text-white'
                        : 'bg-[#161616]/[0.06] text-[#161616]/60 hover:text-[#161616]'
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span className="hidden lg:inline">· {layer.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Split Stage */}
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-4 min-h-0">
          {/* Left: Single Active Feature with smooth key transition */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div key={activeLayer.code} className="animate-hero-copy">
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono-data text-xs tracking-widest font-semibold ${
                    isDark ? 'text-[#cbe819]' : 'text-[#293000]'
                  }`}
                >
                  {activeLayer.code}
                </span>
                <span
                  className={`font-mono-data text-[11px] font-medium ${
                    isDark ? 'text-white/45' : 'text-[#161616]/60'
                  }`}
                >
                  0{activeIndex + 1} / 0{HARDWARE_LAYERS.length}
                </span>
              </div>

              <h2 className="font-display-slant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.02] mt-4">
                {activeLayer.title}
              </h2>

              <p
                className={`mt-4 md:mt-5 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-[520px] ${
                  isDark ? 'text-white/70' : 'text-[#161616]/75'
                }`}
              >
                {activeLayer.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <span className="font-mono-data text-xs text-[#cbe819] bg-[#293000] px-3.5 py-1.5 rounded-full">
                  {activeLayer.metric}
                </span>

                {activeIndex === HARDWARE_LAYERS.length - 1 && (
                  <div className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full bg-[#161616] border border-white/30" title="Black" />
                    <span className="w-4 h-4 rounded-full bg-[#293000] border border-[#cbe819]/40" title="Midnight Olive" />
                    <span className="w-4 h-4 rounded-full bg-[#cbe819]" title="Floof Chartreuse" />
                    <span className="font-mono-data text-[11px] opacity-65">3 strap tones</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Crossfading Hardware Visuals matched to active scroll feature */}
          <div className="lg:col-span-7 h-[260px] sm:h-[340px] lg:h-[64vh] w-full relative overflow-hidden rounded-2xl md:rounded-3xl bg-[#111111]">
            {HARDWARE_LAYERS.map((layer, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={layer.image}
                  src={layer.image}
                  alt={layer.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    isActive
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-[1.04] pointer-events-none'
                  }`}
                />
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
            />

            <div className="relative z-10 h-full p-5 md:p-7 flex items-end justify-between text-white pointer-events-none">
              <span className="font-mono-data text-[11px] uppercase tracking-widest text-[#cbe819]">
                {activeLayer.imageCaption}
              </span>
              <span className="font-mono-data text-xs text-white/75">
                {activeLayer.metric}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom horizontal scroll progress bar */}
        <div className="w-full pt-2">
          <div
            className={`w-full h-[2px] rounded-full overflow-hidden ${
              isDark ? 'bg-white/10' : 'bg-[#161616]/10'
            }`}
          >
            <div
              className={`h-full transition-[width] duration-150 ease-out ${
                isDark ? 'bg-[#cbe819]' : 'bg-[#293000]'
              }`}
              style={{ width: `${Math.max(12, scrollProgress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
