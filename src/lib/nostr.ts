import type { NostrEvent, NostrSigner, UnsignedEvent } from './types';

// NIP-98 HTTP Auth event kind. nmail-api authenticates every alias call with a
// signed kind-27235 event sent as `Authorization: Nostr <base64(JSON event)>`.
// Mirrors nmail-api/src/nip98.ts (NIP98_KIND).
export const NIP98_KIND = 27235;

// Provisioned alias local-part bounds. Mirror nmail-api/src/aliases.ts.
export const ALIAS_LOCAL_PART_MIN = 6;
export const ALIAS_LOCAL_PART_MAX = 47;

// Separators only between alphanumerics (no leading/trailing/repeated . _ -).
const ALIAS_LOCAL_PART = /^[a-z0-9]+([._-][a-z0-9]+)*$/;

// Role/system mailboxes the server refuses to provision (RFC 2142 + common
// service names). Matched with separators stripped. Mirrors RESERVED_LOCAL_PARTS.
const RESERVED_LOCAL_PARTS = new Set([
  'abuse', 'admin', 'administrator', 'billing', 'contact', 'daemon', 'help',
  'hostmaster', 'info', 'legal', 'mail', 'mailerdaemon', 'marketing', 'noc',
  'noreply', 'nostr', 'postmaster', 'privacy', 'root', 'sales', 'security',
  'spam', 'support', 'sysadmin', 'usenet', 'uucp', 'webmaster', 'www',
]);

export type LocalPartError = 'invalid_local_part' | 'reserved_local_part' | null;

/** Validate a local part the same way nmail-api does, for instant UI feedback. */
export function checkLocalPart(localPart: string): LocalPartError {
  if (localPart.length < ALIAS_LOCAL_PART_MIN || localPart.length > ALIAS_LOCAL_PART_MAX) {
    return 'invalid_local_part';
  }
  if (!ALIAS_LOCAL_PART.test(localPart)) return 'invalid_local_part';
  if (RESERVED_LOCAL_PARTS.has(localPart.replace(/[._-]/g, ''))) return 'reserved_local_part';
  return null;
}

export function isValidLocalPart(localPart: string): boolean {
  return checkLocalPart(localPart) === null;
}

function nowSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

/**
 * Build a NIP-98 `Authorization` header value for an authenticated request.
 * The backend verifies the signature and that the `u` (host+path) and `method`
 * tags match the request, with a fresh `created_at` (±60s).
 */
export async function nip98AuthHeader(
  url: string,
  method: string,
  signer: NostrSigner,
): Promise<string> {
  const event = await signer.signEvent({
    kind: NIP98_KIND,
    created_at: nowSeconds(),
    tags: [
      ['u', url],
      ['method', method.toUpperCase()],
    ],
    content: '',
  });
  return `Nostr ${base64(JSON.stringify(event))}`;
}

function base64(value: string): string {
  if (typeof btoa === 'function' && typeof TextEncoder !== 'undefined') {
    const bytes = new TextEncoder().encode(value);
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }
  return Buffer.from(value, 'utf-8').toString('base64');
}

export type { NostrEvent, UnsignedEvent };
