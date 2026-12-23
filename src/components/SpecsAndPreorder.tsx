import { FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { TECH_SPECS } from '../data/feltData';

interface SpecsAndPreorderProps {
  isDark: boolean;
}

export function SpecsAndPreorder({ isDark }: SpecsAndPreorderProps) {
  const [petChoice, setPetChoice] = useState<'dog' | 'cat' | 'both'>('dog');
  const [email, setEmail] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const codeNum = Math.floor(140 + (email.trim().length * 37) % 850);
    setSubmittedCode(`FELT-B1-${codeNum}`);
    setEmail('');
  };

  return (
    <>
      {/* Open Architectural Technical Specifications (no card wrapper) */}
      <section
        id="specs"
        className={`py-20 md:py-28 px-5 sm:px-8 md:px-12 border-t transition-colors duration-300 ${
          isDark
            ? 'bg-[#161616] border-white/[0.06] text-white'
            : 'bg-[#f4f4ee] border-[#161616]/[0.08] text-[#161616]'
        }`}
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono-data text-xs uppercase tracking-[0.16em] text-[#cbe819] bg-[#293000] px-3 py-1.5 rounded-full inline-block">
                Specifications
              </span>
              <h2 className="font-display-slant text-3xl sm:text-4xl md:text-5xl tracking-tight mt-4">
                Engineered down to the gram.
              </h2>
            </div>
            <p
              className={`font-mono-data text-xs ${
                isDark ? 'text-white/50' : 'text-[#161616]/55'
              }`}
            >
              BATCH 01 · HARDWARE REV A
            </p>
          </div>

          <div
            className={`divide-y border-t border-b ${
              isDark
                ? 'divide-white/[0.08] border-white/[0.08]'
                : 'divide-[#161616]/[0.1] border-[#161616]/[0.1]'
            }`}
          >
            {TECH_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-5 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span
                  className={`text-sm font-medium ${
                    isDark ? 'text-white/55' : 'text-[#161616]/60'
                  }`}
                >
                  {spec.label}
                </span>
                <span className="font-mono-data text-sm md:text-[15px] font-medium">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Edge-to-Edge Full-Bleed Batch 01 Founding Reservation Band */}
      <section
        id="preorder"
        className="w-full py-20 md:py-28 px-5 sm:px-8 md:px-12 bg-[#293000] text-white border-t border-[#cbe819]/20 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#cbe819]/12 blur-3xl"
        />

        <div className="w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <img
                src="/brand/felt-icon-lime.png"
                alt="Felt Icon"
                className="h-7 w-auto object-contain"
              />
              <span className="font-mono-data text-xs uppercase tracking-[0.16em] text-[#cbe819]">
                Batch 01 · Founding Reservation
              </span>
            </div>

            <h2 className="font-display-slant text-4xl sm:text-5xl md:text-6xl tracking-tight mt-5">
              Reserve your spot for Batch 01.
            </h2>
            <p className="mt-4 text-white/75 text-base leading-relaxed max-w-[480px]">
              Lock in priority Batch 01 hardware access and early Felt companion app beta invites
              ahead of our public launch.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'dog', label: 'For my Dog' },
                  { id: 'cat', label: 'For my Cat' },
                  { id: 'both', label: 'Dog + Cat Duo' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPetChoice(option.id)}
                  className={`h-9 px-4 rounded-full text-xs font-mono-data transition-all cursor-pointer ${
                    petChoice === option.id
                      ? 'bg-[#cbe819] text-[#161616] font-semibold'
                      : 'bg-white/10 text-white/80 hover:bg-white/15'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {submittedCode ? (
              <div className="mt-6 pt-5 border-t border-white/20 flex items-start gap-3.5">
                <span className="w-8 h-8 rounded-full bg-[#cbe819] text-[#161616] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
                <div>
                  <p className="font-semibold text-base text-white">You’re on the Batch 01 list.</p>
                  <p className="font-mono-data text-xs text-[#cbe819] mt-1">
                    RESERVATION ID: {submittedCode} · SELECTED: {petChoice.toUpperCase()}
                  </p>
                  <p className="text-xs text-white/70 mt-1.5">
                    We’ll email you early app beta invites and dispatch confirmation before shipping.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address for Batch 01 waitlist"
                  className="h-12 flex-1 rounded-full px-5 bg-[#161616] border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#cbe819]"
                />
                <button
                  type="submit"
                  className="h-12 px-7 rounded-full bg-[#cbe819] text-[#161616] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#d8f32d] active:scale-[0.98] transition-all cursor-pointer shrink-0"
                >
                  Join Waitlist
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-10 px-5 sm:px-8 md:px-12 border-t transition-colors duration-300 ${
          isDark
            ? 'bg-[#161616] border-white/[0.06] text-white'
            : 'bg-[#f4f4ee] border-[#161616]/[0.08] text-[#161616]'
        }`}
      >
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/brand/felt-logo-lime.png"
              alt="Felt"
              className="h-5 w-auto object-contain bg-[#161616] px-2.5 py-1 rounded-md"
            />
            <span
              className={`font-mono-data text-xs ${
                isDark ? 'text-white/45' : 'text-[#161616]/55'
              }`}
            >
              Pet Health Telemetry · 2026
            </span>
          </div>

          <div
            className={`flex flex-wrap items-center gap-6 text-xs ${
              isDark ? 'text-white/55' : 'text-[#161616]/65'
            }`}
          >
            <a
              href="#vitals"
              className={`transition-colors ${isDark ? 'hover:text-[#cbe819]' : 'hover:text-[#293000]'}`}
            >
              Dogs &amp; Cats
            </a>
            <a
              href="#inside"
              className={`transition-colors ${isDark ? 'hover:text-[#cbe819]' : 'hover:text-[#293000]'}`}
            >
              Hardware
            </a>
            <a
              href="#app"
              className={`transition-colors ${isDark ? 'hover:text-[#cbe819]' : 'hover:text-[#293000]'}`}
            >
              Companion App
            </a>
            <a
              href="#specs"
              className={`transition-colors ${isDark ? 'hover:text-[#cbe819]' : 'hover:text-[#293000]'}`}
            >
              Specs
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
