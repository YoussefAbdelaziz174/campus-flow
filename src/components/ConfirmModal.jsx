import { createPortal } from 'react-dom';
import { AlertTriangle, X } from 'lucide-react';

/**
 * Reusable Confirmation Modal rendered via React Portal (Bonus Requirement A)
 * Renders outside the #root DOM hierarchy into #modal-root.
 */
export default function ConfirmModal({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed? This action cannot be undone.',
  confirmText = 'Delete',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  const modalRoot = document.getElementById('modal-root') || document.body;

  return createPortal(
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--danger)' }}>
            <AlertTriangle size={22} />
            <h3>{title}</h3>
          </div>
          <button className="btn-icon" onClick={onCancel} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{message}</p>

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
}
