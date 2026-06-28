import { finalizeEvent, generateSecretKey, getPublicKey as pubkeyFromSecret } from 'nostr-tools/pure';
import { BunkerSigner, parseBunkerInput } from 'nostr-tools/nip46';
import { nip19 } from 'nostr-tools';
import { $authUrl, $user } from './store';
import type { NostrSigner, UnsignedEvent } from './types';

// Self-contained connection layer for the three signing methods, built directly
// on nostr-tools (no third-party login widget):
//   - extension : NIP-07 (window.nostr)
//   - bunker    : NIP-46 remote signer (bunker:// URL or name@domain)
//   - nsec      : local private key, kept in memory only (never persisted)
//
// The active signer exposes the minimal { getPublicKey, signEvent } surface the
// rest of the app needs (NIP-98 auth in api.ts). The connected pubkey is
// published to the $user store for the UI.

const SESSION_KEY = 'uid.ovh.session';

let active: NostrSigner | null = null;
let activeBunker: BunkerSigner | null = null;

/** The signer for the current session, or throws `not_connected`. */
export function getActiveSigner(): NostrSigner {
  if (!active) throw new Error('not_connected');
  return active;
}

export function hasExtension(): boolean {
  return typeof window !== 'undefined' && !!window.nostr;
}

export function shortNpub(npub: string): string {
  if (npub.length <= 20) return npub;
  return `${npub.slice(0, 12)}…${npub.slice(-6)}`;
}

// --- method: NIP-07 browser extension -------------------------------------

function extensionSigner(): NostrSigner {
  return {
    async getPublicKey() {
      if (!window.nostr) throw new Error('no_extension');
      return window.nostr.getPublicKey();
    },
    async signEvent(event) {
      if (!window.nostr) throw new Error('no_extension');
      return window.nostr.signEvent(event);
    },
  };
}

export async function connectExtension(): Promise<void> {
  if (!hasExtension()) throw new Error('no_extension');
  const signer = extensionSigner();
  const pubkey = await signer.getPublicKey();
  setActive(signer, null, pubkey);
  persist({ method: 'extension' });
}

// --- method: local private key (nsec), memory-only ------------------------

function localSigner(secretKey: Uint8Array): NostrSigner {
  return {
    async getPublicKey() {
      return pubkeyFromSecret(secretKey);
    },
    async signEvent(event) {
      return finalizeEvent(template(event), secretKey);
    },
  };
}

export async function connectNsec(nsec: string): Promise<void> {
  const secretKey = decodeNsec(nsec.trim());
  const signer = localSigner(secretKey);
  const pubkey = await signer.getPublicKey();
  setActive(signer, null, pubkey);
  // Intentionally NOT persisted: an nsec lives only in this tab's memory.
  clearPersist();
}

function decodeNsec(value: string): Uint8Array {
  try {
    const decoded = nip19.decode(value as `nsec1${string}`);
    if (decoded.type !== 'nsec') throw new Error('not_nsec');
    return decoded.data;
  } catch {
    throw new Error('invalid_nsec');
  }
}

// --- method: NIP-46 remote signer (bunker) --------------------------------

// The bunker may require the user to approve the connection. Instead of a
// programmatic popup (blocked, and not clean), publish the URL to the store so
// the UI can render an approve link the user clicks.
function onauth(url: string): void {
  $authUrl.set(url);
}

function bunkerSigner(bunker: BunkerSigner): NostrSigner {
  return {
    getPublicKey: () => bunker.getPublicKey(),
    signEvent: (event: UnsignedEvent) => bunker.signEvent(template(event)),
  };
}

export async function connectBunker(input: string): Promise<void> {
  $authUrl.set(null);
  const pointer = await parseBunkerInput(input.trim());
  if (!pointer) throw new Error('invalid_bunker');

  const clientSecretKey = generateSecretKey();
  let bunker: BunkerSigner;
  let pubkey: string;
  try {
    bunker = BunkerSigner.fromBunker(clientSecretKey, pointer, { onauth });
    await bunker.connect();
    pubkey = await bunker.getPublicKey();
  } catch {
    $authUrl.set(null);
    throw new Error('bunker_failed');
  }

  setActive(bunkerSigner(bunker), bunker, pubkey);
  // The client key is local to this app (it only authorizes this client to ask
  // the bunker to sign); persisting it lets the session survive a reload.
  persist({ method: 'bunker', clientSecretKey: bytesToHex(clientSecretKey), pointer });
}

// --- session lifecycle ----------------------------------------------------

export async function disconnect(): Promise<void> {
  try {
    if (activeBunker) await activeBunker.close();
  } catch {
    /* ignore close errors */
  }
  active = null;
  activeBunker = null;
  $authUrl.set(null);
  $user.set(null);
  clearPersist();
}

/** Re-establish a persisted extension/bunker session on load. */
export async function restoreSession(): Promise<void> {
  if (typeof window === 'undefined') return;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return;

  let saved: SavedSession;
  try {
    saved = JSON.parse(raw) as SavedSession;
  } catch {
    clearPersist();
    return;
  }

  try {
    if (saved.method === 'extension') {
      if (!hasExtension()) {
        clearPersist();
        return;
      }
      const signer = extensionSigner();
      setActive(signer, null, await signer.getPublicKey());
    } else if (saved.method === 'bunker') {
      const bunker = BunkerSigner.fromBunker(hexToBytes(saved.clientSecretKey), saved.pointer, { onauth });
      await bunker.connect();
      setActive(bunkerSigner(bunker), bunker, await bunker.getPublicKey());
    }
  } catch {
    clearPersist();
  }
}

// --- internals ------------------------------------------------------------

type SavedSession =
  | { method: 'extension' }
  | { method: 'bunker'; clientSecretKey: string; pointer: Awaited<ReturnType<typeof parseBunkerInput>> & object };

function setActive(signer: NostrSigner, bunker: BunkerSigner | null, pubkey: string): void {
  active = signer;
  activeBunker = bunker;
  $authUrl.set(null);
  $user.set({ pubkey, npub: nip19.npubEncode(pubkey) });
}

function template(event: UnsignedEvent) {
  return { kind: event.kind, created_at: event.created_at, tags: event.tags, content: event.content };
}

function persist(session: SavedSession): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    /* storage unavailable */
  }
}

function clearPersist(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
}

function bytesToHex(bytes: Uint8Array): string {
  let hex = '';
  for (const b of bytes) hex += b.toString(16).padStart(2, '0');
  return hex;
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}
