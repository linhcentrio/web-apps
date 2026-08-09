# Vinh Fruit Commerce Runbook

## Production URLs
- App: https://vinh-fruit-commerce.pages.dev
- Health: https://vinh-fruit-commerce.pages.dev/api/health
- Admin: https://vinh-fruit-commerce.pages.dev/admin

## Secrets
- Do not print secrets in logs or chat.
- VPS2 local env: `/home/ubuntu/.openclaw/workspace/secrets/vinh-fruit-commerce.env`
- Cloudflare/Wrangler env: `/home/ubuntu/.openclaw/workspace/.env.secrets`
- Required secrets: `ADMIN_TOKEN`, `AGENT_API_TOKEN`.

## Verify
```bash
npm run verify
set -a && . /home/ubuntu/.openclaw/workspace/secrets/vinh-fruit-commerce.env && set +a
npm run smoke:prod
```

## Deploy
```bash
set -a && . /home/ubuntu/.openclaw/workspace/.env.secrets && set +a
npm run build
npx wrangler pages deploy dist --project-name vinh-fruit-commerce --branch main --commit-dirty=true
```

## D1 Migration
```bash
set -a && . /home/ubuntu/.openclaw/workspace/.env.secrets && set +a
npx wrangler d1 migrations apply vinh-fruit-commerce-db --remote
```

## D1 Backup Export
```bash
mkdir -p backups
set -a && . /home/ubuntu/.openclaw/workspace/.env.secrets && set +a
npx wrangler d1 export vinh-fruit-commerce-db --remote --output=backups/vinh-fruit-commerce-$(date +%Y%m%d-%H%M%S).sql
```

## Rollback
1. Open Cloudflare Pages project `vinh-fruit-commerce`.
2. Pick previous successful deployment.
3. Promote/rollback to that deployment.
4. Run `npm run smoke:prod` with secrets loaded.

## Admin Access
- Preferred: Cloudflare Access policy for `/admin/*` with approved emails.
- Fallback: token login at `/admin/login`.
- Rotate `ADMIN_TOKEN` after staff changes.

## Agent Access
- Hermes on VPS2 is primary.
- VPS1 OpenClaw is auxiliary bridge only.
- Rotate `AGENT_API_TOKEN` if copied to another host.

## Operational Checklist
- Health OK.
- Dashboard loads.
- Product list loads.
- Cart quote works.
- Checkout creates order.
- Admin can see order.
- Shipment can be created.
- Chat/contact create lead/message.
