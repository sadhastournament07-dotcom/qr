import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface InfoModalProps {
  id: string;
  titleId: string;
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Standard modal dialog used for Privacy Policy and Contact Support details.
 */
export function InfoModal({
  id,
  titleId,
  title,
  open,
  onClose,
  children,
}: InfoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant p-gutter-lg max-w-lg w-full backdrop:bg-light-scrim/60"
    >
      <header className="flex items-center justify-between gap-gutter-md mb-gutter-md">
        <h2 id={titleId} className="font-title text-title-lg text-light-on-surface">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container hover:bg-light-blue-tint text-light-on-surface"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex flex-col gap-gutter-sm mb-gutter-lg">{children}</div>

      <footer className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
        >
          <span>Close</span>
        </button>
      </footer>
    </dialog>
  );
}
