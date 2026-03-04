import React, { useEffect, useState } from 'react';
import { Bell, Search, Menu, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <header
      className={`sticky top-0 z-30 h-16 flex items-center px-4 lg:px-6 gap-4 transition-all duration-300 ${
        scrolled
          ? 'bg-[hsl(215,35%,10%)]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-[hsl(215,35%,10%)]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <button
        onClick={onMenuClick}
        className="lg:hidden text-white/60 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
        aria-label="Open navigation menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="search"
            placeholder="Search vehicles, drivers, trips..."
            className="w-full bg-white/8 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 focus:border-[hsl(210,90%,55%)]/50 transition-all duration-200"
            aria-label="Search"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button
          className="relative p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
          aria-label="View notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-full bg-[hsl(210,90%,55%)] flex items-center justify-center">
            <span className="text-xs font-bold text-white">SA</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white leading-tight">Super Admin</p>
            <p className="text-[10px] text-white/40 leading-tight">Full Access</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;