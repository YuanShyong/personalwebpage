import React, { useState } from 'react';
import { FileText, Moon, Sun } from 'lucide-react';
import { ProfileConfig } from '../types';

interface HeaderNavProps {
  profile: ProfileConfig;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  profile,
  activeTab,
  setActiveTab,
}) => {
  const [isDay, setIsDay] = useState(() => document.documentElement.dataset.theme === 'day');
  const nextTheme = isDay ? 'night' : 'day';

  const switchTheme = () => {
    document.documentElement.dataset.theme = nextTheme;
    setIsDay(!isDay);
    try {
      localStorage.setItem('site-theme', nextTheme);
    } catch {
      // The toggle still works for this visit when storage is blocked.
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'research', label: 'Research', icon: 'fa-shapes' },
    { id: 'publications', label: 'Publications', icon: 'fa-book-bookmark' },
    { id: 'teaching', label: 'Teaching', icon: 'fa-chalkboard-user' },
    { id: 'misc', label: 'CV & Links', icon: 'fa-file-pdf' },
    { id: 'contact', label: 'Contact', icon: 'fa-envelope' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-emerald-500/30 shadow-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand / Name Header */}
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="text-left group cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 rounded"
        >
          <div className="font-serif font-semibold text-lg sm:text-xl text-heading tracking-tight group-hover:text-emerald-400 transition whitespace-nowrap flex items-center gap-2">
            <span>{profile.name}</span>
            <span className="hidden xl:inline text-xs font-sans font-normal text-slate-400">
              ({profile.chineseName})
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 font-sans">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 lg:px-3 py-1.5 text-xs font-medium whitespace-nowrap transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  isActive
                    ? 'bg-emerald-400 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-900/80'
                }`}
              >
                <i className={`fa-solid ${item.icon} text-[10px] hidden lg:inline`} aria-hidden="true"></i>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: CV & Theme Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          {profile.cvLink && (
            <a
              href={profile.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              onMouseDown={(event) => event.stopPropagation()}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 font-sans text-xs font-semibold tracking-wide text-slate-950 shadow-sm transition hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <FileText size={14} aria-hidden="true" />
              <span>CV</span>
            </a>
          )}
          <button
            type="button"
            onClick={switchTheme}
            onMouseDown={(event) => event.stopPropagation()}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            className="flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:border-emerald-400 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 cursor-pointer"
          >
            {isDay ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
            <span className="hidden sm:inline">{isDay ? 'Night' : 'Day'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu Bar */}
      <nav aria-label="Primary navigation" className="md:hidden flex overflow-x-auto gap-1.5 px-4 py-2 bg-slate-950 border-t border-slate-800 scrollbar-none font-sans">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={activeTab === item.id ? 'page' : undefined}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
              activeTab === item.id
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-900/80'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-[10px]`} aria-hidden="true"></i>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
};
