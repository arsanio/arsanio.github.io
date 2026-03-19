import React, { useState, useEffect } from 'react';
import { Article } from '../types';

interface ArticleEditorProps {
  article?: Article | null;
  onSave: (title: string, content: string, tags: string[]) => void;
  onCancel: () => void;
}

const ArticleEditor: React.FC<ArticleEditorProps> = ({ article, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setContent(article.content);
      setTagsInput(article.tags.join(', '));
    } else {
      setTitle('');
      setContent('');
      setTagsInput('');
    }
  }, [article]);

  const handleSave = () => {
    if (!title.trim()) return;
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);
    onSave(title.trim(), content.trim(), tags);
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="fade-in max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold glow-text text-[#fafad2] mb-1">
          {article ? '// Edit Article' : '// New Article'}
        </h2>
        <p className="text-xs opacity-30">
          {article ? 'Modify your article below' : 'Create a new knowledge entry'}
        </p>
      </div>

      <div className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs uppercase tracking-widest opacity-40 mb-2">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter article title..."
            className="input-field text-lg font-medium"
            autoFocus
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-xs uppercase tracking-widest opacity-40 mb-2">
            Tags <span className="opacity-50">(comma separated)</span>
          </label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="e.g., security, networking, linux"
            className="input-field"
          />
        </div>

        {/* Content */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs uppercase tracking-widest opacity-40">
              Content
            </label>
            <span className="text-[10px] font-mono opacity-25">
              {wordCount} words
            </span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article content here...

You can use plain text formatting:
  • Use line breaks for paragraphs
  • Use indentation for code blocks
  • Use ── for dividers
  • Use > for quotes"
            className="textarea-field min-h-[350px]"
          />
        </div>

        {/* Preview Tags */}
        {tagsInput && (
          <div>
            <label className="block text-xs uppercase tracking-widest opacity-40 mb-2">
              Tag Preview
            </label>
            <div className="flex flex-wrap gap-1">
              {tagsInput.split(',').map((t, i) => {
                const tag = t.trim();
                return tag ? (
                  <span key={i} className="tag">
                    #{tag}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[rgba(250,250,210,0.08)]">
          <button onClick={onCancel} className="btn-primary opacity-60 hover:opacity-100">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className={`btn-primary flex items-center gap-2 ${
              !title.trim() ? 'opacity-30 cursor-not-allowed' : ''
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
              <polyline points="17,21 17,13 7,13 7,21" />
              <polyline points="7,3 7,8 15,8" />
            </svg>
            {article ? 'Update Article' : 'Save Article'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleEditor;
