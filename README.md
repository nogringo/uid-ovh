# uid.ovh

Landing + alias dashboard for **uid.ovh**, a Nostr ⇄ email bridge. Connect with
your Nostr key (NIP-07, NIP-46, or nsec) and claim a real `name@uid.ovh` address.

Astro 7 (static) + a React island (the dashboard) + Tailwind v4. Bilingual EN/FR.

## Develop

```bash
cp .env.example .env
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run check    # types
```

`PUBLIC_API_MODE=mock` (default) runs the dashboard against an in-browser fake
backend (localStorage); set `live` to use the real `nmail-api`.

## Config (`.env`, all `PUBLIC_*`, inlined at build)

| Var | Purpose |
| --- | --- |
| `PUBLIC_API_MODE` | `mock` or `live` |
| `PUBLIC_API_BASE_URL` | `nmail-api` base URL; empty = same-origin |
| `PUBLIC_ALIAS_DOMAIN` | alias domain (`uid.ovh`) |
| `PUBLIC_FREE_MAX_ALIASES` | free-plan cap shown in the UI (default: 10; premium is unlimited server-side) |

## Backend

Frontend only. In `live` mode it calls `nmail-api`, authenticated with NIP-98
(kind-27235) on every request:

| Method | Path | Action |
| --- | --- | --- |
| `GET` | `/aliases` | list |
| `PUT` | `/aliases/{name}?visibility=public\|private` | claim / set visibility |
| `DELETE` | `/aliases/{name}` | release |

The alias domain is the request `Host`, so serve the site and proxy `/aliases` +
`/.well-known/nostr.json` on `uid.ovh` (same-origin). Deploy: [DEPLOY.md](DEPLOY.md).
