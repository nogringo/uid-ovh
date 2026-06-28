import { ApiError } from '../../lib/api';
import { ui, type UiKey } from '../../i18n/ui';

/** Map a thrown error to a known `err.*` i18n key, falling back to generic. */
export function errKey(e: unknown): UiKey {
  const raw = e instanceof ApiError ? e.code : e instanceof Error ? e.message : 'generic';
  const norm = raw === 'no_signer' ? 'noSigner' : raw;
  const key = `err.${norm}` as UiKey;
  return key in ui.en ? key : 'err.generic';
}
