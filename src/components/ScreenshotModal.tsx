import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ScreenshotItem } from '../data/appData';

interface ScreenshotModalProps {
  screenshots: ScreenshotItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

/**
 * Fullscreen modal previewing SADHA'S app screenshots with keyboard and button navigation.
 */
export function ScreenshotModal({
  screenshots,
  activeIndex,
  onClose,
  onChangeIndex,
}: ScreenshotModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  const index = activeIndex ?? 0;
  const current = screenshots[index] ?? screenshots[0];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((index - 1 + screenshots.length) % screenshots.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((index + 1) % screenshots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, index, screenshots.length, onChangeIndex]);

  const handlePrev = () => {
    onChangeIndex((index - 1 + screenshots.length) % screenshots.length);
  };

  const handleNext = () => {
    onChangeIndex((index + 1) % screenshots.length);
  };

  return (
    <dialog
      ref={dialogRef}
      id="screenshot-modal"
      aria-labelledby="screenshot-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant p-gutter-md md:p-gutter-lg max-w-md w-full backdrop:bg-light-scrim/80"
    >
      <header className="flex items-center justify-between gap-gutter-md mb-gutter-md">
        <h2
          id="screenshot-modal-title"
          className="font-title text-title-lg text-light-on-surface"
        >
          Screenshot preview
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container hover:bg-light-blue-tint text-light-on-surface transition-colors duration-state-change ease-state-change"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex items-center justify-center bg-light-surface-container-low rounded-md p-gutter-sm border border-light-outline-variant mb-gutter-md">
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[70vh] w-auto rounded-md object-contain"
        />
      </div>

      <footer className="flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-blue-tint font-label text-label-lg transition-colors duration-state-change ease-state-change"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
          {index + 1} / {screenshots.length}
        </span>
        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-blue-tint font-label text-label-lg transition-colors duration-state-change ease-state-change"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </footer>
    </dialog>
  );
}
