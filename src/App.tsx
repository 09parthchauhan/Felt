import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VitalsSection } from './components/VitalsSection';
import { InsideSection } from './components/InsideSection';
import { AppPreviewSection } from './components/AppPreviewSection';
import { SpecsAndPreorder } from './components/SpecsAndPreorder';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light-theme');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light-theme');
    }
  }, [isDark]);

  const scrollToPreorder = () => {
    const el = document.getElementById('preorder');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onPreorderClick={scrollToPreorder}
      />
      <main className="flex-1">
        <HeroSection isDark={isDark} onPreorderClick={scrollToPreorder} />
        <VitalsSection isDark={isDark} />
        <InsideSection isDark={isDark} />
        <AppPreviewSection isDark={isDark} />
        <SpecsAndPreorder isDark={isDark} />
      </main>
    </div>
  );
}
