# Deploy

Static build served by **Caddy**, which also proxies the alias API to `nmail-api`
on the same origin (`nmail-api` derives the alias domain from the request Host).

GitHub Actions ([deploy.yml](.github/workflows/deploy.yml)) builds on push to
`main` and force-pushes `dist/` to the orphan **`built`** branch (built files
only, at the root). The VPS serves that branch.

## VPS: first time

```bash
sudo git clone --depth 1 --single-branch -b built \
  https://github.com/nogringo/uid-ovh.git /var/www/uid-ovh
```

`/etc/caddy/Caddyfile`:

```caddy
uid.ovh {
	encode zstd gzip

	@api path /aliases /aliases/* /.well-known/nostr.json
	handle @api {
		reverse_proxy 127.0.0.1:3000   # nmail-api; Caddy keeps the Host
	}

	handle {
		root * /var/www/uid-ovh
		@assets path /_astro/*
		header @assets Cache-Control "public, max-age=31536000, immutable"
		try_files {path} {path}/ {path}.html /index.html
		file_server
	}
}
```

```bash
sudo systemctl reload caddy
```

## VPS: update

`built` is force-pushed, so reset (not pull):

```bash
sudo git -C /var/www/uid-ovh fetch --depth 1 origin built
sudo git -C /var/www/uid-ovh reset --hard origin/built
```

Automate with a cron/systemd timer or a webhook.

## Build config

`PUBLIC_*` (public, inlined at build) are set in
[deploy.yml](.github/workflows/deploy.yml): `PUBLIC_API_MODE=live`,
`PUBLIC_API_BASE_URL=` (empty, same-origin), `PUBLIC_ALIAS_DOMAIN=uid.ovh`,
`PUBLIC_FREE_MAX_ALIASES=10`.
