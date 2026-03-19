import { useState, useEffect, useMemo, useCallback } from 'react';
import BinaryRain from './components/BinaryRain';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ArticleView from './components/ArticleView';
import ArticleEditor from './components/ArticleEditor';
import WelcomeScreen from './components/WelcomeScreen';
import DeleteModal from './components/DeleteModal';
import { Article } from './types';
import { getArticles, saveArticles, generateId } from './store';

type View = 'home' | 'view' | 'edit' | 'new';

function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<View>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Load articles on mount
  useEffect(() => {
    setArticles(getArticles());
  }, []);

  // Show toast notification
  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  }, []);

  // Filtered articles based on search
  const filteredArticles = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const q = searchQuery.toLowerCase();
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q) ||
        a.tags.some((t) => t.includes(q))
    );
  }, [articles, searchQuery]);

  // Selected article
  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedId) || null,
    [articles, selectedId]
  );

  // Handlers
  const handleSelectArticle = (id: string) => {
    setSelectedId(id);
    setView('view');
    setSidebarOpen(false);
  };

  const handleNewArticle = () => {
    setSelectedId(null);
    setView('new');
    setSidebarOpen(false);
  };

  const handleEditArticle = () => {
    setView('edit');
  };

  const handleSaveArticle = (title: string, content: string, tags: string[]) => {
    let updated: Article[];

    if (view === 'edit' && selectedArticle) {
      // Update existing
      updated = articles.map((a) =>
        a.id === selectedArticle.id
          ? { ...a, title, content, tags, updatedAt: Date.now() }
          : a
      );
      showToast('Article updated successfully');
    } else {
      // Create new
      const newArticle: Article = {
        id: generateId(),
        title,
        content,
        tags,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      updated = [newArticle, ...articles];
      setSelectedId(newArticle.id);
      showToast('Article created successfully');
    }

    setArticles(updated);
    saveArticles(updated);
    setView('view');
  };

  const handleCancelEdit = () => {
    if (selectedArticle) {
      setView('view');
    } else {
      setView('home');
    }
  };

  const handleDeleteRequest = () => {
    if (selectedArticle) {
      setDeleteTarget(selectedArticle);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      const updated = articles.filter((a) => a.id !== deleteTarget.id);
      setArticles(updated);
      saveArticles(updated);
      setSelectedId(null);
      setView('home');
      setDeleteTarget(null);
      showToast('Article deleted');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteTarget(null);
  };

  // Render main content
  const renderContent = () => {
    switch (view) {
      case 'view':
        if (selectedArticle) {
          return (
            <ArticleView
              article={selectedArticle}
              onEdit={handleEditArticle}
              onDelete={handleDeleteRequest}
            />
          );
        }
        return <WelcomeScreen articleCount={articles.length} onNewArticle={handleNewArticle} />;

      case 'edit':
        return (
          <ArticleEditor
            article={selectedArticle}
            onSave={handleSaveArticle}
            onCancel={handleCancelEdit}
          />
        );

      case 'new':
        return (
          <ArticleEditor
            article={null}
            onSave={handleSaveArticle}
            onCancel={handleCancelEdit}
          />
        );

      default:
        return <WelcomeScreen articleCount={articles.length} onNewArticle={handleNewArticle} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#fafad2] relative">
      {/* Binary Rain Background */}
      <BinaryRain />

      {/* App Content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <Header
          onNewArticle={handleNewArticle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <Sidebar
            articles={filteredArticles}
            selectedId={selectedId}
            onSelect={handleSelectArticle}
            isOpen={sidebarOpen}
          />

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-20 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <DeleteModal
          articleTitle={deleteTarget.title}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 fade-in">
          <div className="glass-panel glow-border px-5 py-3 flex items-center gap-3 text-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fafad2" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22,4 12,14.01 9,11.01" />
            </svg>
            <span className="text-[#fafad2] opacity-80">{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
