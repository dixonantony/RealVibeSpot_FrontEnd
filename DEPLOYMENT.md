# Cloudflare Pages deployment

Build locally first with Node 24 and `npm.cmd ci`, then `npm.cmd run build`. Direct Upload uses the `out` directory. For a Git-integrated Pages project, use build command `npm run build`, output directory `out` and set `NODE_VERSION=24`. Configure the public `SITE_URL` and content mode separately for preview and production. The GitHub Actions workflow validates and packages the export without deploying.

With the owner's approval and a configured Pages project, run `npx.cmd wrangler pages deploy out --project-name <project> --branch preview` against a nonproduction branch. Confirm page navigation and security headers on the returned preview URL. Deploy to the production branch only after approval. Review hosting plan limits before public traffic.

In Pages, open Custom domains and follow the provider's DNS verification steps. Confirm the managed HTTPS certificate becomes active and redirect HTTP to HTTPS if the zone configuration requires it. Legacy deployment rollback is available from the Pages deployment history. Confirm the previous release's URL and content before promoting it, then verify the public site. Future data entry can trigger a new static build without keeping the editor's computer online.

[Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
## Cloudflare Workers (current project setup)

The live project is a Cloudflare **Workers** project named `realvibespot-frontend` with build command `npm run build` and deploy command `npx wrangler deploy`. `wrangler.jsonc` configures it as a static-assets Worker that serves `./out`. Without that file, `wrangler deploy` tries to auto-convert the app to OpenNext. That conversion fails on a static export with `ENOENT ... .next/standalone/.next/server/pages-manifest.json`. `public/_headers` is copied into `out/` and applies to Workers static assets. Check locally with `npm run build && npx wrangler deploy --dry-run`.
