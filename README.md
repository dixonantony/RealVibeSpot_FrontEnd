# RealVibeSpot

An independent technology publication and shopping discovery portal. The default build is a clearly labelled demonstration edition.

## Windows PowerShell

Use Node.js 24 LTS and npm. The `.cmd` launchers work in PowerShell installations that restrict script execution.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000. To check and serve the Cloudflare Pages artifact locally:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

The production build writes `out/`. The preview serves it on port 4173. Stop the preview before browser automation if you want Playwright to manage it.

```powershell
npx.cmd playwright install chromium firefox webkit
npm.cmd run test:e2e
```

Browser reports are in `playwright-report/`. The screenshots are in `test-results/`.

Sample content is sourced from `src/content/`. To supply actual publishing data, follow [Content ingestion](CONTENT_INGESTION.md). For hosting and rollback see [Deployment](DEPLOYMENT.md). Review [Known limitations](KNOWN_LIMITATIONS.md) and [Legal readiness](LEGAL_COMPLIANCE_CHECKLIST.md) before commercial launch.


For a Lighthouse audit of the static preview, install Playwright Chromium and run:

```powershell
npm.cmd run audit:lighthouse
```

Results are written to `lighthouse-results/`. The script reserves localhost ports 4174 and 9222 by default.