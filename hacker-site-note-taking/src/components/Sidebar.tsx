import React from 'react';
import { Article } from '../types';

interface SidebarProps {
  articles: Article[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  isOpen: boolean;
}

const formatDate = (timestamp: number) => {
  const d = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const Sidebar: React.FC<SidebarProps> = ({ articles, selectedId, onSelect, isOpen }) => {
  return (
    <aside
      className={`
        fixed md:relative z-30 md:z-auto
        top-[57px] md:top-auto left-0 h-[calc(100vh-57px)] md:h-auto
        w-72 md:w-72 shrink-0
        glass-panel glow-border rounded-none border-t-0 border-b-0 border-l-0
        overflow-y-auto
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}
    >
      {/* Article count */}
      <div className="px-4 py-3 border-b border-[rgba(250,250,210,0.08)]">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest opacity-40">
            Articles
          </span>
          <span className="text-xs opacity-30 font-mono">
            [{articles.length}]
          </span>
        </div>
      </div>

      {/* Article List */}
      <div className="py-2">
        {articles.length === 0 && (
          <div className="px-4 py-8 text-center opacity-30 text-sm">
            No articles found.<br />
            Create your first one!
          </div>
        )}
        {articles.map((article) => (
          <button
            key={article.id}
            onClick={() => onSelect(article.id)}
            className={`
              w-full text-left px-4 py-3 transition-all duration-200
              border-l-2 hover:bg-[rgba(250,250,210,0.05)]
              ${selectedId === article.id
                ? 'border-l-[#fafad2] bg-[rgba(250,250,210,0.08)]'
                : 'border-l-transparent'
              }
            `}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className={`text-sm font-medium leading-tight truncate ${
                selectedId === article.id ? 'text-[#fafad2]' : 'text-[rgba(250,250,210,0.7)]'
              }`}>
                {article.title}
              </h3>
            </div>
            <p className="text-[11px] opacity-30 mt-1 truncate">
              {article.content.substring(0, 60)}...
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-[10px] opacity-25 font-mono">
                {formatDate(article.updatedAt)}
              </span>
              {article.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="tag text-[9px] py-0">
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-3 border-t border-[rgba(250,250,210,0.06)] bg-[rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 text-[10px] opacity-25">
          <span className="inline-block w-2 h-2 rounded-full bg-[#fafad2] opacity-50 animate-pulse"></span>
          <span>arsan.io v1.0 • local storage</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
