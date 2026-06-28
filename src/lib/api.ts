import { apiOrigin, config } from './config';
import { nip98AuthHeader } from './nostr';
import { getActiveSigner } from './signer';
import type { Alias, Visibility } from './types';

/** Error whose `.code` maps to an `err.<code>` i18n key. */
export class ApiError extends Error {
  code: string;
  constructor(code: string, message?: string) {
    super(message ?? code);
    this.code = code;
  }
}

export interface UidApi {
  listAliases(): Promise<Alias[]>;
  /** Claim a new alias (PUT). Idempotent: re-PUT updates its visibility. */
  claimAlias(localPart: string, visibility: Visibility): Promise<Alias>;
  /** Flip an existing alias between public/private (a PUT with the new value). */
  setVisibility(alias: Alias, visibility: Visibility): Promise<Alias>;
  deleteAlias(alias: Alias): Promise<void>;
}

// ----------------------------------------------------------------------------
// Live implementation: talks to nmail-api's REST alias lifecycle.
//   GET    /aliases                          → { aliases: [...] }
//   PUT    /aliases/{name}?visibility=...     → { alias }   (201 / 200)
//   DELETE /aliases/{name}                    → 204
// The alias domain is the request Host (config.aliasDomain), never in the path.
// Auth is NIP-98 on every call.
// ----------------------------------------------------------------------------
const live: UidApi = {
  async listAliases() {
    const body = await authed('/aliases', 'GET');
    return (body.aliases ?? []).map(normalizeAlias);
  },

  async claimAlias(localPart, visibility) {
    const body = await authed(aliasPath(localPart, visibility), 'PUT');
    return normalizeAlias(body.alias);
  },

  async setVisibility(alias, visibility) {
    const body = await authed(aliasPath(alias.localPart, visibility), 'PUT');
    return normalizeAlias(body.alias ?? { ...alias, visibility });
  },

  async deleteAlias(alias) {
    await authed(`/aliases/${encodeURIComponent(alias.localPart)}`, 'DELETE');
  },
};

function aliasPath(localPart: string, visibility: Visibility): string {
  return `/aliases/${encodeURIComponent(localPart)}?visibility=${visibility}`;
}

async function authed(path: string, method: string) {
  const url = `${apiOrigin()}${path}`;
  const auth = await nip98AuthHeader(url, method, getActiveSigner());
  const res = await fetch(url, { method, headers: { authorization: auth } });
  return parse(res);
}

async function parse(res: Response): Promise<any> {
  let body: any = null;
  try {
    body = await res.json();
  } catch {
    /* empty body (e.g. 204) */
  }
  if (!res.ok) {
    throw new ApiError(body?.error ?? 'generic', body?.message);
  }
  return body ?? {};
}

function normalizeAlias(a: any): Alias {
  return {
    domain: a.domain ?? config.aliasDomain,
    localPart: a.localPart ?? a.local_part,
    visibility: (a.visibility ?? 'public') as Visibility,
    pubkey: a.pubkey,
  };
}

// ----------------------------------------------------------------------------
// Mock implementation: in-browser fake backend persisted to localStorage, so
// the dashboard runs end-to-end without a server. It still calls the real
// signer once so the connect flow is exercised in mock mode.
// ----------------------------------------------------------------------------
function mockKey(pubkey: string): string {
  return `uid.ovh.mock.${pubkey}`;
}

function loadMock(pubkey: string): Alias[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(mockKey(pubkey));
    if (raw) return JSON.parse(raw) as Alias[];
  } catch {
    /* ignore */
  }
  return [];
}

function saveMock(pubkey: string, aliases: Alias[]): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(mockKey(pubkey), JSON.stringify(aliases));
  }
}

async function delay<T>(value: T): Promise<T> {
  await new Promise((r) => setTimeout(r, 260));
  return value;
}

function makeMock(): UidApi {
  return {
    async listAliases() {
      const pubkey = await getActiveSigner().getPublicKey();
      return delay(loadMock(pubkey));
    },
    async claimAlias(localPart, visibility) {
      const pubkey = await getActiveSigner().getPublicKey();
      const aliases = loadMock(pubkey);
      if (aliases.length >= config.freeMaxAliases) throw new ApiError('alias_limit_reached');
      if (aliases.some((a) => a.localPart === localPart)) throw new ApiError('alias_taken');
      const alias: Alias = { domain: config.aliasDomain, localPart, visibility };
      aliases.push(alias);
      saveMock(pubkey, aliases);
      return delay(alias);
    },
    async setVisibility(alias, visibility) {
      const pubkey = await getActiveSigner().getPublicKey();
      const aliases = loadMock(pubkey);
      const found = aliases.find((a) => a.localPart === alias.localPart);
      if (!found) throw new ApiError('alias_not_found');
      found.visibility = visibility;
      saveMock(pubkey, aliases);
      return delay({ ...found });
    },
    async deleteAlias(alias) {
      const pubkey = await getActiveSigner().getPublicKey();
      const aliases = loadMock(pubkey).filter((a) => a.localPart !== alias.localPart);
      saveMock(pubkey, aliases);
      await delay(null);
    },
  };
}

export const api: UidApi = config.apiMode === 'live' ? live : makeMock();
export const isMock = config.apiMode !== 'live';
