# Architecture

Next.js App Router generates static files at build time. The section and detail routes share route generators and present validated entries. Server components resolve content and related routes at build time. Client components handle search, theme, comparison and browser-local preferences. Query parameters support direct links to filtered pages and selections.

`src/content/` contains the sample catalog and production feed. `src/lib/` handles schema validation, repository adapters, media and configuration. `src/components/` contains UI and browser interaction. Cloudflare Pages can serve the result with the publishing computer offline.