import { useEffect, useRef, useState } from 'react';
import { Cat, Dog, ShieldAlert } from 'lucide-react';
import { PetSpecies, SPECIES_PROFILES } from '../data/feltData';

interface VitalsSectionProps {
  isDark: boolean;
}

export function VitalsSection({ isDark }: VitalsSectionProps) {
  const [species, setSpecies] = useState<PetSpecies>('dog');
  const [expandProgress, setExpandProgress] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const profile = SPECIES_PROFILES[species];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setExpandProgress(1);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Starts expanding as section enters bottom of viewport (rect.top = vh * 0.95)
      // Reaches full 100% page width once scrolled into comfortable view
      const raw = (vh * 0.95 - rect.top) / (vh * 0.58);
      const clamped = Math.max(0, Math.min(1, raw));
      setExpandProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Smooth cubic ease-out for scroll expansion: small centered frame -> full 100% edge-to-edge canvas
  // Keeping section height stable prevents anchor scroll shifts below the fold
  const eased = 1 - Math.pow(1 - expandProgress, 3);
  const widthPct = 76 + eased * 24; // 76% -> 100% edge-to-edge
  const radiusPx = Math.round((1 - eased) * 32); // 32px -> 0px
  const scaleVal = 0.94 + eased * 0.06;

  return (
    <section
      id="vitals"
      ref={sectionRef}
      className={`py-10 md:py-14 min-h-[92vh] flex items-center transition-colors duration-300 ${
        isDark ? 'bg-[#161616] text-white' : 'bg-[#f4f4ee] text-[#161616]'
      }`}
    >
      {/* Scroll-expanding edge-to-edge dog/cat canvas */}
      <div className="w-full flex justify-center">
        <div
          className="relative overflow-hidden bg-[#111111] text-white min-h-[84vh] will-change-[width,transform,border-radius]"
          style={{
            width: `${widthPct}%`,
            borderRadius: `${radiusPx}px`,
            transform: `scale(${scaleVal})`,
          }}
        >
          {/* Full-bleed background photography of Dog / Cat */}
          <img
            key={profile.image}
            src={profile.image}
            alt={`${profile.petName} wearing the ${profile.modelName} smart collar`}
            className="absolute inset-0 w-full h-full object-cover object-[50%_36%] transition-opacity duration-500"
          />

          {/* Editorial dark scrims for crisp contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/55 to-black/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#161616]/85 via-[#161616]/30 to-transparent"
          />

          {/* Content overlaid directly onto the edge-to-edge photography */}
          <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 py-8 md:py-12 min-h-[inherit] flex flex-col justify-between gap-12">
            {/* Top row: Label + Dog/Cat Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-data inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#cbe819] bg-[#293000]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#cbe819]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#cbe819] animate-pulse-soft" />
                  {profile.modelName} · {profile.weight}
                </span>
                <span className="hidden md:inline-block font-mono-data text-xs text-white/65">
                  {profile.petName} · {profile.breed}
                </span>
              </div>

              <div className="inline-flex p-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setSpecies('dog')}
                  className={`h-9 px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer ${
                    species === 'dog'
                      ? 'bg-[#cbe819] text-[#161616]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Dog className="w-4 h-4" />
                  Dogs · 24g
                </button>
                <button
                  type="button"
                  onClick={() => setSpecies('cat')}
                  className={`h-9 px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer ${
                    species === 'cat'
                      ? 'bg-[#cbe819] text-[#161616]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Cat className="w-4 h-4" />
                  Cats · 16g
                </button>
              </div>
            </div>

            {/* Bottom editorial narrative + hairline biometric strip (no boxed cards) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pt-16 md:pt-24">
              <div className="lg:col-span-6">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.18em] text-[#cbe819]">
                  Calibrated for Dogs &amp; Cats
                </p>
                <h2 className="font-display-slant text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.02] mt-2.5">
                  {profile.headline}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-[520px]">
                  {profile.description}
                </p>
                <div className="mt-5 inline-flex items-center gap-2.5 text-xs font-mono-data text-white/85">
                  <ShieldAlert className="w-4 h-4 text-[#cbe819] shrink-0" />
                  <span>{profile.alertBanner}</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/20 pt-5 gap-y-6 gap-x-4">
                  {profile.metrics.map((metric) => (
                    <div key={metric.label} className="sm:border-l sm:first:border-l-0 sm:border-white/15 sm:pl-4 sm:first:pl-0">
                      <p className="font-mono-data text-[10px] uppercase tracking-wider text-white/55">
                        {metric.label}
                      </p>
                      <p className="font-mono-data text-2xl sm:text-[26px] font-semibold mt-1.5 tracking-tight text-white">
                        {metric.value}
                      </p>
                      <p className="font-mono-data text-[10px] text-[#cbe819] mt-1">
                        {metric.delta}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
