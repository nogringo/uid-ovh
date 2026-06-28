import { atom } from 'nanostores';

export interface AuthUser {
  /** hex pubkey (used for the API + as event.pubkey) */
  pubkey: string;
  /** bech32 npub (used for display) */
  npub: string;
}

export const $user = atom<AuthUser | null>(null);

/**
 * NIP-46 auth-challenge URL. When a remote signer asks the user to approve the
 * connection, we publish the URL here so the UI can show a link (a user click,
 * not a programmatic popup). Null when there is nothing to approve.
 */
export const $authUrl = atom<string | null>(null);
