import React from 'react';

interface HeaderProps {
  onNewArticle: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ onNewArticle, searchQuery, onSearchChange, onToggleSidebar, sidebarOpen }) => {
  return (
    <header className="relative z-20 glass-panel glow-border border-b border-t-0 border-x-0 rounded-none px-4 md:px-6 py-3">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Logo + Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleSidebar}
            className="md:hidden text-[#fafad2] opacity-70 hover:opacity-100 transition-opacity"
            title="Toggle sidebar"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {sidebarOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </>
              )}
            </svg>
          </button>

          <div className="flex items-center gap-2 cursor-default select-none">
            {/* Terminal icon */}
            <div className="w-8 h-8 rounded border border-[rgba(250,250,210,0.3)] flex items-center justify-center text-xs font-bold text-[#fafad2] bg-[rgba(250,250,210,0.05)]">
              {'>_'}
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold tracking-wider logo-pulse text-[#fafad2]">
                arsan.io
              </h1>
              <p className="text-[10px] tracking-[0.2em] uppercase opacity-40 -mt-1 hidden sm:block">
                The Hacker's Encyclopedia
              </p>
            </div>
          </div>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-md mx-2">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30"
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fafad2" strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="input-field pl-9 py-2 text-sm"
            />
          </div>
        </div>

        {/* Right: New Article */}
        <button
          onClick={onNewArticle}
          className="btn-primary flex items-center gap-2 shrink-0 text-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="hidden sm:inline">New Article</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
