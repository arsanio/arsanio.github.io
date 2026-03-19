import React from 'react';

interface WelcomeScreenProps {
  articleCount: number;
  onNewArticle: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ articleCount, onNewArticle }) => {
  return (
    <div className="fade-in flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      {/* ASCII Art Logo */}
      <pre className="text-[#fafad2] opacity-20 text-[8px] md:text-[10px] leading-tight mb-6 font-mono select-none">
{`
  ▄▄▄       ██▀███    ██████  ▄▄▄       ███▄    █    ██▓ ▒█████  
 ▒████▄    ▓██ ▒ ██▒▒██    ▒ ▒████▄     ██ ▀█   █   ▓██▒▒██▒  ██▒
 ▒██  ▀█▄  ▓██ ░▄█ ▒░ ▓██▄   ▒██  ▀█▄  ▓██  ▀█ ██▒ ▒██▒▒██░  ██▒
 ░██▄▄▄▄██ ▒██▀▀█▄    ▒   ██▒░██▄▄▄▄██ ▓██▒  ▐▌██▒ ░██░▒██   ██░
  ▓█   ▓██▒░██▓ ▒██▒▒██████▒▒ ▓█   ▓██▒▒██░   ▓██░ ░██░░ ████▓▒░
  ▒▒   ▓▒█░░ ▒▓ ░▒▓░▒ ▒▓▒ ▒ ░ ▒▒   ▓▒█░░ ▒░   ▒ ▒  ░▓  ░ ▒░▒░▒░
   ▒   ▒▒ ░  ░▒ ░ ▒░░ ░▒  ░ ░  ▒   ▒▒ ░░ ░░   ░ ▒░  ▒ ░  ░ ▒ ▒░
   ░   ▒     ░░   ░ ░  ░  ░    ░   ▒      ░   ░ ░   ▒ ░░ ░ ░ ▒ 
       ░  ░   ░           ░        ░  ░         ░   ░      ░ ░ 
`}
      </pre>

      <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[rgba(250,250,210,0.3)] to-transparent mb-6"></div>

      <h2 className="text-2xl md:text-3xl font-bold glow-text text-[#fafad2] mb-2">
        Welcome to arsan.io
      </h2>
      <p className="text-sm opacity-40 mb-8 max-w-md leading-relaxed">
        Your personal hacker's encyclopedia. Select an article from the sidebar 
        or create a new one to begin documenting your knowledge.
      </p>

      {/* Stats */}
      <div className="glass-panel glow-border px-8 py-5 mb-8 text-center">
        <div className="text-3xl font-bold text-[#fafad2] glow-text font-mono">
          {articleCount}
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] opacity-30 mt-1">
          Articles in Database
        </div>
      </div>

      <button onClick={onNewArticle} className="btn-primary flex items-center gap-2 px-6 py-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Create New Article
      </button>

      {/* Terminal prompt */}
      <div className="mt-12 text-xs font-mono opacity-15">
        <span className="text-[#fafad2]">root@arsan</span>
        <span className="opacity-50">:</span>
        <span className="text-[rgba(250,250,210,0.5)]">~</span>
        <span className="opacity-50">$ </span>
        <span className="animate-pulse">█</span>
      </div>
    </div>
  );
};

export default WelcomeScreen;
