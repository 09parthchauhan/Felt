import { useState } from 'react';
import { Activity, Cpu, HeartPulse, Layers, Smartphone, Wifi } from 'lucide-react';

interface AppPreviewSectionProps {
  isDark: boolean;
}

type ScreenView = 'activity' | 'vitals' | 'device' | 'scroll';

const SCREEN_VIEWS: {
  id: ScreenView;
  label: string;
  src: string;
  alt: string;
}[] = [
  {
    id: 'activity',
    label: 'Live',
    src: '/app/app-screen-activity.jpg',
    alt: "Felt app Live Activity screen showing Lulu's Collar 82%, 7,420 steps goal arc, 3.8 km distance, and 420 kcal",
  },
  {
    id: 'vitals',
    label: 'Health',
    src: '/app/app-screen-vitals.jpg',
    alt: 'Felt app Activity Rings and Live Health & Vital Metrics showing 84 BPM heart rate, 38.5 °C temperature, hydration, and 8.2 hrs sleep',
  },
  {
    id: 'device',
    label: 'Timeline',
    src: '/app/app-screen-device.jpg',
    alt: 'Felt app AI Insight, Collar Device Status v2.4.1-FLOOF, and Recent Activity Timeline',
  },
  {
    id: 'scroll',
    label: 'Full Scroll',
    src: '/app/app-live-full.jpg',
    alt: 'Full scrollable Felt app Live telemetry interface',
  },
];

export function AppPreviewSection({ isDark }: AppPreviewSectionProps) {
  const [view, setView] = useState<ScreenView>('activity');
  const activeScreen = SCREEN_VIEWS.find((s) => s.id === view) ?? SCREEN_VIEWS[0];

  return (
    <section
      id="app"
      className={`py-20 md:py-28 px-5 sm:px-8 md:px-12 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#161616] border-white/[0.06] text-white'
          : 'bg-[#f4f4ee] border-[#161616]/[0.08] text-[#161616]'
      }`}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left editorial narrative */}
        <div className="lg:col-span-6">
          <span className="font-mono-data inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#cbe819] bg-[#293000] px-3 py-1.5 rounded-full">
            <Smartphone className="w-3.5 h-3.5" />
            Felt App · Active Development
          </span>

          <h2 className="font-display-slant text-3xl sm:text-4xl md:text-5xl tracking-tight mt-4">
            Built in-house for calm daily clarity.
          </h2>

          <p
            className={`mt-4 text-base leading-relaxed ${
              isDark ? 'text-white/65' : 'text-[#161616]/70'
            }`}
          >
            Most pet trackers bury you in raw graphs. Here is a real preview of our companion app
            in active development—built around{' '}
            <strong className="font-semibold">live vitals, daily rings, and AI insights</strong>.
          </p>

          <div
            className={`mt-10 divide-y border-t ${
              isDark
                ? 'divide-white/[0.08] border-white/[0.08]'
                : 'divide-[#161616]/[0.1] border-[#161616]/[0.1]'
            }`}
          >
            {[
              {
                num: '01',
                title: 'Live Activity & Goal Rings',
                desc: 'Track daily steps, distance, active minutes, and calorie burn with clear 10,000-step progress rings.',
              },
              {
                num: '02',
                title: 'Vital Metrics at a Glance',
                desc: 'Continuous heart rate (BPM), body temperature (°C), hydration status, stress level, and sleep duration.',
              },
              {
                num: '03',
                title: 'AI Insights & Collar Diagnostics',
                desc: 'Actionable daily walk nudges paired with live battery, firmware, signal strength, and activity timeline logs.',
              },
            ].map((item) => (
              <div key={item.num} className="py-5 flex items-baseline gap-5">
                <span
                  className={`font-mono-data text-xs font-semibold shrink-0 ${
                    isDark ? 'text-[#cbe819]' : 'text-[#293000]'
                  }`}
                >
                  {item.num}
                </span>
                <div>
                  <h3 className="font-semibold text-base">{item.title}</h3>
                  <p
                    className={`text-sm mt-1 leading-relaxed ${
                      isDark ? 'text-white/60' : 'text-[#161616]/65'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Authentic iPhone Frame displaying actual extracted Felt App UI screens */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-[336px]">
            {/* Left hardware side buttons (Action + Volume) */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[104px] w-[3px] h-7 rounded-l-sm bg-white/25"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[148px] w-[3px] h-11 rounded-l-sm bg-white/25"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[202px] w-[3px] h-11 rounded-l-sm bg-white/25"
            />
            {/* Right hardware side power button */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-[3px] top-[162px] w-[3px] h-16 rounded-r-sm bg-white/25"
            />

            {/* iPhone Outer Titanium Shell */}
            <div className="rounded-[52px] p-[11px] bg-gradient-to-b from-[#2f2f31] via-[#1c1c1e] to-[#262628] shadow-[0_36px_90px_rgba(0,0,0,0.75)] ring-1 ring-white/20">
              {/* iPhone OLED Display Screen */}
              <div className="rounded-[42px] bg-[#060606] text-white overflow-hidden flex flex-col h-[640px] border border-black relative">
                {/* iOS Status Bar + Dynamic Island */}
                <div className="px-6 pt-3 pb-1.5 flex items-center justify-between text-[11px] font-semibold tracking-tight select-none bg-[#060606] shrink-0">
                  <span className="w-10">9:41</span>

                  {/* Dynamic Island Pill */}
                  <div className="h-[24px] w-[98px] rounded-full bg-black border border-white/[0.08] flex items-center justify-between px-2.5 shadow-inner">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#cbe819] animate-pulse-soft" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#161822] ring-1 ring-white/10" />
                  </div>

                  <div className="w-12 flex items-center justify-end gap-1.5 text-white/90">
                    <Wifi className="w-3.5 h-3.5" />
                    <div className="w-5 h-2.5 rounded-[3px] border border-white/50 p-[1.5px] flex items-center">
                      <span className="h-full w-3.5 rounded-[1.5px] bg-white" />
                    </div>
                  </div>
                </div>

                {/* Actual Extracted App UI Viewport */}
                <div
                  className={`flex-1 bg-[#060606] px-2 ${
                    view === 'scroll' ? 'overflow-y-auto' : 'overflow-hidden flex items-start'
                  }`}
                >
                  <img
                    key={activeScreen.src}
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    className={`w-full block ${
                      view === 'scroll' ? 'h-auto pb-2' : 'h-full object-contain object-top'
                    }`}
                  />
                </div>

                {/* Interactive iPhone Screen Switcher + Home Indicator */}
                <div className="mt-auto bg-[#0f0f10]/95 backdrop-blur-md border-t border-white/[0.08] px-3 pt-2 pb-2 shrink-0">
                  <div className="grid grid-cols-4 gap-1">
                    {[
                      { id: 'activity' as const, label: 'Live', icon: Activity },
                      { id: 'vitals' as const, label: 'Health', icon: HeartPulse },
                      { id: 'device' as const, label: 'Timeline', icon: Cpu },
                      { id: 'scroll' as const, label: 'Scroll All', icon: Layers },
                    ].map((item) => {
                      const Icon = item.icon;
                      const active = view === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setView(item.id)}
                          className={`py-1 flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${
                            active ? 'text-[#cbe819]' : 'text-white/45 hover:text-white/75'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span className="text-[9.5px] font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* iOS Home Indicator */}
                  <div className="mt-2.5 flex justify-center">
                    <span className="w-24 h-1 rounded-full bg-white/35" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
