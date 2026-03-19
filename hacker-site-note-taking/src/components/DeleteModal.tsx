import React from 'react';

interface DeleteModalProps {
  articleTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ articleTitle, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="relative glass-panel glow-border p-6 max-w-sm w-full fade-in">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[rgba(255,80,80,0.1)] border border-[rgba(255,80,80,0.2)] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#ff6b6b]">Delete Article</h3>
            <p className="text-xs opacity-40">This action cannot be undone</p>
          </div>
        </div>

        <p className="text-sm opacity-70 mb-6 leading-relaxed">
          Are you sure you want to delete{' '}
          <span className="text-[#fafad2] font-medium">"{articleTitle}"</span>?
          This will permanently remove it from your database.
        </p>

        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="btn-primary text-sm px-4 py-2">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-danger text-sm px-4 py-2">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
