import { useEffect, useRef, useState } from 'react';

interface HeroSectionProps {
  isDark: boolean;
  onPreorderClick: () => void;
}

export function HeroSection({ isDark, onPreorderClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const collarMotionRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    dragStartX: 0,
    dragStartY: 0,
    dragging: false,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const tick = () => {
      const s = stateRef.current;
      const ease = s.dragging ? 0.22 : 0.085;
      const goalX = s.dragging ? s.dragOffsetX : s.targetX;
      const goalY = s.dragging ? s.dragOffsetY : s.targetY;

      s.currentX += (goalX - s.currentX) * ease;
      s.currentY += (goalY - s.currentY) * ease;

      const el = collarMotionRef.current;
      if (el) {
        const rotY = Math.max(-16, Math.min(16, s.currentX * 0.26));
        const rotX = Math.max(-12, Math.min(12, -s.currentY * 0.24));
        el.style.transform = `perspective(900px) translate3d(${s.currentX.toFixed(2)}px, ${s.currentY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      const sh = shadowRef.current;
      if (sh) {
        sh.style.transform = `translate3d(${(s.currentX * 0.55).toFixed(2)}px, ${(s.currentY * 0.25).toFixed(2)}px, 0) scale(${(1 - Math.abs(s.currentY) * 0.0012).toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const s = stateRef.current;
    if (s.dragging) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    s.targetX = nx * 42;
    s.targetY = ny * 28;
  };

  const handleSectionPointerLeave = () => {
    const s = stateRef.current;
    if (s.dragging) return;
    s.targetX = 0;
    s.targetY = 0;
  };

  const handleCollarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.dragStartX = e.clientX - s.currentX;
    s.dragStartY = e.clientY - s.currentY;
    s.dragOffsetX = s.currentX;
    s.dragOffsetY = s.currentY;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCollarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const rawX = e.clientX - s.dragStartX;
    const rawY = e.clientY - s.dragStartY;
    s.dragOffsetX = Math.max(-220, Math.min(220, rawX));
    s.dragOffsetY = Math.max(-140, Math.min(140, rawY));
  };

  const handleCollarPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className={`relative min-h-[100svh] max-h-[1080px] pt-20 pb-8 md:pb-11 px-4 sm:px-6 md:px-12 flex flex-col justify-between overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#161616] text-white' : 'bg-[#f4f4ee] text-[#161616]'
      }`}
    >
      {/* Subtle studio radial spotlight behind hardware centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-hero-spotlight"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 49%, rgba(58, 66, 18, 0.42) 0%, rgba(34, 36, 28, 0.52) 26%, rgba(22, 22, 22, 0) 64%)'
            : 'radial-gradient(circle at 50% 49%, rgba(203, 232, 25, 0.22) 0%, rgba(235, 237, 222, 0.55) 35%, rgba(244, 244, 238, 0) 68%)',
        }}
      />

      {/* Top meta row matching reference hero */}
      <div className="relative z-20 w-full flex items-center justify-between gap-3 pt-3 md:pt-5 animate-hero-meta">
        <span
          className={`text-[11px] sm:text-xs md:text-[13px] font-medium tracking-tight truncate ${
            isDark ? 'text-white/60' : 'text-[#161616]/65'
          }`}
        >
          Introducing Felt One
        </span>
        <span
          className={`font-mono-data text-[10px] sm:text-[11px] md:text-xs tracking-tight shrink-0 ${
            isDark ? 'text-white/50' : 'text-[#161616]/55'
          }`}
        >
          Dog &amp; cat tracker · 2026
        </span>
      </div>

      {/* Monumental display typography layered behind the floating smart collar */}
      <div className="relative z-10 w-full min-w-0 flex-1 flex items-center justify-center my-4 select-none overflow-hidden">
        <h1
          aria-label="Felt One"
          className={`font-display-slant animate-hero-title w-full text-center leading-[0.86] tracking-[-0.045em] whitespace-nowrap transition-colors text-[clamp(2.55rem,12.8vw,4.5rem)] md:text-[clamp(5rem,15.5vw,17.2rem)] ${
            isDark ? 'text-white' : 'text-[#161616]'
          }`}
        >
          Felt<span className="inline-block w-[0.12em]" />One
        </h1>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative flex flex-col items-center animate-hero-collar">
            <div
              ref={collarMotionRef}
              onPointerDown={handleCollarPointerDown}
              onPointerMove={handleCollarPointerMove}
              onPointerUp={handleCollarPointerUp}
              onPointerCancel={handleCollarPointerUp}
              className={`pointer-events-auto touch-none select-none will-change-transform ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              title="Move cursor or drag to inspect Felt One"
            >
              <img
                src="/images/felt-hero-collar.png"
                alt="Felt One smart pet health collar with tactile orange power button and chartreuse reflective strap"
                draggable={false}
                className="animate-float-collar w-[155px] sm:w-[240px] md:w-[315px] lg:w-[355px] h-auto object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.75)]"
              />
            </div>
            <div
              ref={shadowRef}
              aria-hidden="true"
              className={`-mt-3 w-44 md:w-60 h-5 rounded-full blur-xl will-change-transform ${
                isDark ? 'bg-black/80' : 'bg-black/25'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Bottom copy + pricing/CTA cluster matching reference hero */}
      <div className="relative z-20 w-full flex flex-col md:flex-row md:items-end justify-between gap-6 pt-2">
        <p
          className={`animate-hero-copy max-w-[330px] text-sm md:text-[15px] leading-[1.5] font-normal ${
            isDark ? 'text-white/65' : 'text-[#161616]/70'
          }`}
        >
          A featherlight smart collar for dogs and cats. Continuous vitals, sleep &amp; early alerts
          — built for every quiet sign.
        </p>

        <div className="animate-hero-cta flex flex-wrap items-center gap-3.5">
          <span
            className={`font-mono-data text-[11px] uppercase tracking-wider mr-1 ${
              isDark ? 'text-white/45' : 'text-[#161616]/50'
            }`}
          >
            Batch 01 · Early Access
          </span>

          <button
            type="button"
            onClick={onPreorderClick}
            className="h-11 px-6 rounded-full bg-[#cbe819] text-[#161616] text-sm font-semibold tracking-tight hover:bg-[#d8f32d] active:scale-[0.98] transition-all cursor-pointer"
          >
            Join Waitlist
          </button>

          <a
            href="#vitals"
            className={`h-11 px-6 rounded-full border text-sm font-medium tracking-tight inline-flex items-center justify-center transition-colors ${
              isDark
                ? 'border-white/20 text-white/85 hover:border-white/45 hover:bg-white/[0.04]'
                : 'border-[#161616]/20 text-[#161616] hover:border-[#161616]/50 hover:bg-[#161616]/[0.04]'
            }`}
          >
            Explore
          </a>
        </div>
      </div>
    </section>
  );
}
