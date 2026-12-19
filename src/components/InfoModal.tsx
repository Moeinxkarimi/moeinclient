import { useEffect } from 'react';
import { InfoModalState } from '../types';

interface InfoModalProps {
  modal: InfoModalState;
  onClose: () => void;
}

export function InfoModal({ modal, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!modal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal.open, onClose]);

  if (!modal.open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-surface-main/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lc-modal-pop w-full max-w-lg rounded-lg lc-glass border border-electric-purple/50 p-gutter-xl flex flex-col gap-gutter-md shadow-2xl">
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="font-title text-label-sm text-subtle-cyan uppercase">{modal.tag}</span>
            <h3 id="info-modal-title" className="font-display text-headline-md text-on-surface mt-1">
              {modal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded bg-surface-secondary border border-outline-variant flex items-center justify-center text-on-surface hover:border-electric-purple shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <p className="font-body text-body-md text-on-surface-variant">{modal.body}</p>
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
