export type Visibility = 'public' | 'private';

/** A provisioned alias, as returned by nmail-api GET/PUT /aliases. */
export interface Alias {
  domain: string;
  localPart: string;
  visibility: Visibility;
  /** Present on API responses; not used for auth, kept for display/debug. */
  pubkey?: string;
}

/** Minimal signer surface the app relies on (extension, nsec, or NIP-46). */
export interface NostrEvent {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: string[][];
  content: string;
  sig: string;
}

export interface UnsignedEvent {
  kind: number;
  created_at: number;
  tags: string[][];
  content: string;
}

export interface NostrSigner {
  getPublicKey(): Promise<string>;
  signEvent(event: UnsignedEvent): Promise<NostrEvent>;
}

declare global {
  interface Window {
    nostr?: NostrSigner;
  }
}
