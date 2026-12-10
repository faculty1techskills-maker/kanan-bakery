import { useBakery } from '../context/BakeryContext';

export function Toast() {
  const { toastMessage } = useBakery();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-deep-cocoa text-on-primary px-5 py-3 rounded-full shadow-lg font-label text-label-md flex items-center gap-2 border border-secondary/40"
    >
      <span className="material-symbols-outlined text-secondary text-title-md" aria-hidden="true">
        check_circle
      </span>
      <span>{toastMessage}</span>
    </div>
  );
}
