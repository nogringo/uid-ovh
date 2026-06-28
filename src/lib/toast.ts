import { atom } from 'nanostores';

export type ToastKind = 'error' | 'success' | 'info';

export interface Toast {
  id: number;
  message: string;
  kind: ToastKind;
}

export const $toasts = atom<Toast[]>([]);

const TIMEOUT_MS = 5000;
let seq = 0;

/** Show a transient toast. Auto-dismisses; also dismissible by the user. */
export function toast(message: string, kind: ToastKind = 'error'): void {
  const id = ++seq;
  $toasts.set([...$toasts.get(), { id, message, kind }]);
  if (typeof window !== 'undefined') {
    window.setTimeout(() => dismissToast(id), TIMEOUT_MS);
  }
}

export function dismissToast(id: number): void {
  $toasts.set($toasts.get().filter((t) => t.id !== id));
}
