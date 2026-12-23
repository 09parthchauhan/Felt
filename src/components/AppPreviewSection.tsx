import { useState } from 'react';
import {
  Activity,
  BatteryCharging,
  Bell,
  FileText,
  HeartPulse,
  Smartphone,
  TrendingUp,
  Wifi,
} from 'lucide-react';
import { PetSpecies, SPECIES_PROFILES } from '../data/feltData';

interface AppPreviewSectionProps {
  isDark: boolean;
}

type AppTab = 'vitals' | 'trends' | 'vet';

export function AppPreviewSection({ isDark }: AppPreviewSectionProps) {
  const [pet, setPet] = useState<PetSpecies>('dog');
  const [tab, setTab] = useState<AppTab>('vitals');
  const profile = SPECIES_PROFILES[pet];

  const points = profile.sparkline;
  const minVal = Math.min(...points) - 2;
  const maxVal = Math.max(...points) + 2;
  const coords = points.map((v, i) => {
    const x = (i / (points.length - 1)) * 260;
    const y = 66 - ((v - minVal) / (maxVal - minVal)) * 52;
    return { x, y };
  });
  const svgPoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPoints = `0,72 ${svgPoints} 260,72`;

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
            Most pet trackers bury you in raw graphs. We are building the Felt iOS &amp; Android
            app from scratch around one question:{' '}
            <strong className="font-semibold">is my pet feeling normal today?</strong>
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
                title: 'Personal Baseline Engine',
                desc: 'Learns your dog or cat’s unique resting heart rate and sleep cadence within 7 days.',
              },
              {
                num: '02',
                title: 'Early Anomaly Alerts',
                desc: 'Gentle push notifications when resting respiratory rate or nighttime restlessness spikes.',
              },
              {
                num: '03',
                title: 'One-Tap Vet PDF Summary',
                desc: 'Share 30-day biometric trends directly with your vet before every checkup.',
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

        {/* Right: Authentic iPhone Hardware Frame & Native iOS App Preview */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[360px]">
            {/* Left hardware side buttons (Action + Volume) */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[108px] w-[3px] h-7 rounded-l-sm bg-white/25"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[154px] w-[3px] h-11 rounded-l-sm bg-white/25"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[208px] w-[3px] h-11 rounded-l-sm bg-white/25"
            />
            {/* Right hardware side power button */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-[3px] top-[168px] w-[3px] h-16 rounded-r-sm bg-white/25"
            />

            {/* iPhone Outer Titanium Shell */}
            <div className="rounded-[54px] p-[11px] bg-gradient-to-b from-[#2f2f31] via-[#1c1c1e] to-[#262628] shadow-[0_36px_90px_rgba(0,0,0,0.75)] ring-1 ring-white/20">
              {/* iPhone OLED Display Screen */}
              <div className="rounded-[44px] bg-[#0b0b0c] text-white overflow-hidden flex flex-col min-h-[650px] border border-black relative">
                {/* iOS Status Bar + Dynamic Island */}
                <div className="px-7 pt-3.5 pb-2 flex items-center justify-between text-[11px] font-semibold tracking-tight select-none">
                  <span className="w-10">9:41</span>

                  {/* Dynamic Island Pill */}
                  <div className="h-[26px] w-[104px] rounded-full bg-black border border-white/[0.08] flex items-center justify-between px-2.5 shadow-inner">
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

                {/* iOS App Navigation Header */}
                <div className="px-5 pt-2 pb-3 flex items-center justify-between">
                  <img
                    src="/brand/felt-logo-lime.png"
                    alt="Felt App"
                    className="h-4 w-auto object-contain"
                  />

                  {/* iOS Segmented Pet Switcher */}
                  <div className="inline-flex items-center bg-[#1c1c1e] p-0.5 rounded-full border border-white/10">
                    <button
                      type="button"
                      onClick={() => setPet('dog')}
                      className={`px-3 py-1 rounded-full font-mono-data text-[10px] transition-all cursor-pointer ${
                        pet === 'dog'
                          ? 'bg-[#cbe819] text-[#161616] font-semibold'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Milo
                    </button>
                    <button
                      type="button"
                      onClick={() => setPet('cat')}
                      className={`px-3 py-1 rounded-full font-mono-data text-[10px] transition-all cursor-pointer ${
                        pet === 'cat'
                          ? 'bg-[#cbe819] text-[#161616] font-semibold'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Nori
                    </button>
                  </div>
                </div>

                {/* Scrollable iOS App Body */}
                <div className="flex-1 px-5 pb-4 flex flex-col gap-3.5">
                  {/* Pet Profile & Live Collar Status Card */}
                  <div className="rounded-3xl p-4 bg-gradient-to-br from-[#293000] to-[#171a06] border border-[#cbe819]/25 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={profile.image}
                        alt={profile.petName}
                        className="w-12 h-12 rounded-full object-cover object-[50%_30%] ring-2 ring-[#cbe819]/50"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-[15px] font-semibold leading-tight">
                            {profile.petName}
                          </p>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#cbe819]" />
                        </div>
                        <p className="font-mono-data text-[10px] text-white/65 mt-0.5">
                          {profile.modelName} · 86% BAT
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-data text-[10px] px-2.5 py-1 rounded-full bg-[#cbe819] text-[#161616] font-semibold">
                      NORMAL
                    </span>
                  </div>

                  {/* Active Tab Screen */}
                  {tab === 'vitals' && (
                    <>
                      <div className="grid grid-cols-2 gap-2.5">
                        {profile.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl p-3.5 bg-[#161618] border border-white/[0.07]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono-data text-[9px] text-white/50">
                                {m.label}
                              </span>
                              <Activity className="w-3 h-3 text-[#cbe819]" />
                            </div>
                            <p className="font-mono-data text-[22px] font-semibold mt-1.5 text-white tracking-tight">
                              {m.value}
                            </p>
                            <p className="font-mono-data text-[9px] text-[#cbe819] mt-1">
                              {m.delta}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl p-4 bg-[#161618] border border-white/[0.07]">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="font-mono-data text-[10px] text-white/50">
                            RESTING HR · 12H CURVE
                          </span>
                          <span className="font-mono-data text-[10px] text-[#cbe819]">
                            LIVE SYNC
                          </span>
                        </div>
                        <svg viewBox="0 0 260 74" className="w-full h-20 overflow-visible">
                          <defs>
                            <linearGradient id="feltHrArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#cbe819" stopOpacity="0.28" />
                              <stop offset="100%" stopColor="#cbe819" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <polygon points={areaPoints} fill="url(#feltHrArea)" />
                          <polyline
                            fill="none"
                            stroke="#cbe819"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={svgPoints}
                          />
                        </svg>
                      </div>

                      <div className="rounded-2xl px-3.5 py-3 bg-[#161618] border border-white/[0.07] flex items-center gap-2.5">
                        <BatteryCharging className="w-4 h-4 text-[#cbe819] shrink-0" />
                        <p className="text-[11px] text-white/75 leading-snug">
                          {profile.alertBanner}
                        </p>
                      </div>
                    </>
                  )}

                  {tab === 'trends' && (
                    <div className="rounded-2xl p-4 bg-[#161618] border border-white/[0.07] divide-y divide-white/[0.08]">
                      {profile.metrics.map((m) => (
                        <div key={m.label} className="py-3 first:pt-1 last:pb-1 flex items-center justify-between">
                          <div>
                            <p className="font-mono-data text-[10px] text-white/50">{m.label}</p>
                            <p className="font-mono-data text-[11px] text-[#cbe819] mt-0.5">
                              {m.delta}
                            </p>
                          </div>
                          <p className="font-mono-data text-lg font-semibold">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'vet' && (
                    <div className="rounded-2xl p-4 bg-[#161618] border border-white/[0.07] space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-data text-[11px] text-[#cbe819]">
                          30-DAY WELLNESS REPORT
                        </span>
                        <Bell className="w-3.5 h-3.5 text-white/50" />
                      </div>
                      <p className="text-xs text-white/75 leading-relaxed">
                        Ready to share with Dr. Mehta · Includes resting HR baseline, sleep
                        duration, and zero fever spikes over the past 30 days.
                      </p>
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono-data text-[11px]">
                        <span className="text-white/50">FELT-VET-2026.PDF</span>
                        <span className="text-[#cbe819]">VERIFIED</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Native iOS Frosted Bottom Tab Bar + Home Indicator */}
                <div className="mt-auto bg-[#141416]/95 backdrop-blur-md border-t border-white/[0.08] px-6 pt-2.5 pb-2">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'vitals' as const, label: 'Vitals', icon: HeartPulse },
                      { id: 'trends' as const, label: 'Trends', icon: TrendingUp },
                      { id: 'vet' as const, label: 'Vet PDF', icon: FileText },
                    ].map((item) => {
                      const Icon = item.icon;
                      const active = tab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTab(item.id)}
                          className={`py-1 flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                            active ? 'text-[#cbe819]' : 'text-white/45 hover:text-white/75'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-[10px] font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* iOS Home Indicator */}
                  <div className="mt-3 flex justify-center">
                    <span className="w-28 h-1 rounded-full bg-white/35" />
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
