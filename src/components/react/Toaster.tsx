import { useStore } from '@nanostores/react';
import { $toasts, dismissToast } from '../../lib/toast';

export default function Toaster() {
  const toasts = useStore($toasts);
  if (toasts.length === 0) return null;

  return (
    <div className="toaster" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.kind}`} role="alert">
          <span className="toast-msg">{t.message}</span>
          <button
            type="button"
            className="toast-close"
            aria-label="Dismiss"
            onClick={() => dismissToast(t.id)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
