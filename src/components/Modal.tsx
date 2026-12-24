import React, { useEffect } from 'react';
import { Icon } from './Icon';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#281715]/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[88vh] flex flex-col bg-light-surface rounded-t-xl sm:rounded-xl border border-light-outline-variant shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1">
          <div className="w-10 h-1.5 rounded-full bg-light-outline-variant" />
        </div>
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-light-outline-variant shrink-0">
          <h2 className="font-title text-title-lg text-light-on-surface">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉視窗"
            className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-colors cursor-pointer"
          >
            <Icon name="close" className="text-[22px]" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
