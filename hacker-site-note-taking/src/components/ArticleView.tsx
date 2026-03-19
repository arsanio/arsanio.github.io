import React from 'react';
import { Article } from '../types';

interface ArticleViewProps {
  article: Article;
  onEdit: () => void;
  onDelete: () => void;
}

const formatFullDate = (timestamp: number) => {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const ArticleView: React.FC<ArticleViewProps> = ({ article, onEdit, onDelete }) => {
  return (
    <div className="fade-in max-w-3xl mx-auto">
      {/* Article Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h1 className="text-2xl md:text-3xl font-bold glow-text leading-tight text-[#fafad2]">
            {article.title}
          </h1>
          <div className="flex gap-2 shrink-0 mt-1">
            <button onClick={onEdit} className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
            <button onClick={onDelete} className="btn-danger text-xs px-3 py-1.5 flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
              Delete
            </button>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs opacity-40 mb-3">
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Created: {formatFullDate(article.createdAt)}
          </span>
          {article.updatedAt !== article.createdAt && (
            <span>• Updated: {formatFullDate(article.updatedAt)}</span>
          )}
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {article.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-[rgba(250,250,210,0.1)] mb-6"></div>

      {/* Content */}
      <div className="article-content text-[rgba(250,250,210,0.85)]">
        {article.content}
      </div>

      {/* Footer */}
      <div className="mt-10 pt-4 border-t border-[rgba(250,250,210,0.06)] flex items-center justify-between">
        <span className="text-[10px] opacity-20 font-mono">
          article_id: {article.id}
        </span>
        <span className="text-[10px] opacity-20 font-mono">
          {article.content.split(/\s+/).length} words
        </span>
      </div>
    </div>
  );
};

export default ArticleView;
