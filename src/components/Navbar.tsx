import { Moon, Sun } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onPreorderClick: () => void;
}

const NAV_LINKS = [
  { label: 'Vitals', href: '#vitals' },
  { label: 'Inside', href: '#inside' },
  { label: 'App', href: '#app' },
  { label: 'Specs', href: '#specs' },
];

export function Navbar({ isDark, onToggleTheme, onPreorderClick }: NavbarProps) {
  return (
    <header
      className={`animate-hero-nav fixed top-0 inset-x-0 z-50 transition-colors duration-300 backdrop-blur-md border-b ${
        isDark
          ? 'bg-[#161616]/80 border-white/[0.06] text-white'
          : 'bg-[#f4f4ee]/85 border-[#161616]/[0.08] text-[#161616]'
      }`}
    >
      <div className="w-full px-4 sm:px-6 md:px-12 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="Felt Home">
          <img
            src="/brand/felt-logo-lime.png"
            alt="Felt"
            className={`h-4 sm:h-5 md:h-[22px] w-auto object-contain transition-all ${
              isDark ? '' : 'bg-[#161616] px-2.5 py-1 rounded-lg h-6 sm:h-7 md:h-8'
            }`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-tight">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isDark
                  ? 'text-white/60 hover:text-white'
                  : 'text-[#161616]/60 hover:text-[#161616]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`h-9 px-2.5 rounded-full border flex items-center gap-2 transition-colors cursor-pointer ${
              isDark
                ? 'bg-[#1f1f1f] border-white/15 text-white/60'
                : 'bg-white border-[#161616]/15 text-[#161616]/60'
            }`}
          >
            <Sun
              className={`w-3.5 h-3.5 transition-colors ${
                !isDark ? 'text-[#161616]' : 'text-white/40'
              }`}
            />
            <span
              className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${
                isDark ? 'bg-white/10' : 'bg-[#161616]/10'
              }`}
            >
              <Moon
                className={`w-2.5 h-2.5 ${isDark ? 'text-[#cbe819]' : 'text-[#161616]/45'}`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={onPreorderClick}
            className="h-9 px-5 rounded-full bg-[#cbe819] text-[#161616] text-[13px] font-semibold tracking-tight hover:bg-[#d8f32d] active:scale-[0.98] transition-all cursor-pointer"
          >
            Join Waitlist
          </button>
        </div>
      </div>
    </header>
  );
}
