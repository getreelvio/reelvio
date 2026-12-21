# Reelvio MCP endpoint (stub)

Minimal streamable-HTTP MCP server for pre-launch registry submission.
Tools `submit_video`, `get_performance`, `list_channels` return waitlist guidance.

## Deploy (needs Cloudflare account access)

```bash
cd worker
npx wrangler login        # browser OAuth with the Cloudflare account that owns reelvio.io
npx wrangler deploy       # deploys to reelvio-mcp.<account>.workers.dev
```

Then attach the production route so `https://reelvio.io/mcp` answers:

- Dashboard: Workers & Pages → `reelvio-mcp` → Settings → Domains & Routes → Add route
  - Route: `reelvio.io/mcp*`, Zone: `reelvio.io`
- Or uncomment `[[routes]]` in `wrangler.toml` and redeploy.

Note: a Worker route on `reelvio.io/mcp*` only intercepts that path;
the apex keeps serving the GitHub Pages landing via DNS A records.
The apex DNS record must be proxied (orange cloud) for the route to fire —
see `../DEPLOY.md` for the exact DNS records.

## Test

```bash
curl https://reelvio.io/mcp
curl -X POST https://reelvio.io/mcp -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```
