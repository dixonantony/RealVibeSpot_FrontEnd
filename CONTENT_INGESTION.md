# Content ingestion

Draft → Validation → Editorial Review → Approved → Published → Updated or Archived.

Default builds select approved sample entries from the demo catalog. For production, provide verified records in `src/content/published.json`, mark each record `demo: false` and `status: published`, and supply an HTTPS `SITE_URL`. Production admission also requires `verification: verified`. Keep sources, language, rights, dates, publication status, and AI assistance accurate. Update body content in the data envelope or extend the local adapter with a Markdown parser before introducing Markdown files.

Use stable section and slug pairs. Express internal relations as exact detail paths, ending in a slash. Build after updates to validate links and metadata. The demonstration edition is noindex and omits sample records from XML syndication.
## Mobile, automobiles and movie releases

The three directories read `src/content/updates.json` in both editions. The backend can use GSMArena and Team-BHP as editorial sources where access and reuse terms permit it. Publish original factual writeups in the backend snapshot and retain specific source links as editorial provenance. The Mobile and Automobiles pages display the writeups. The backend must check any required public attribution before approving a record. Movie entries use confirmed India release dates and the cinema chain, distributor or streaming platform. Theatre and OTT are separate release events. An availability listing alone does not establish a premiere date.

To refresh from a JSON feed whose access and public display terms you have verified, run `node scripts/import-updates.mjs https://your-approved-feed.example/updates.json`. The same command accepts a local JSON file reviewed by your editors. The import validates the complete snapshot before replacing the existing snapshot. It does not crawl any publisher. Set `APPROVED_CONTENT_FEED_URL` in the build environment to fetch the backend snapshot automatically before `npm run build`. Without that variable the build uses the local snapshot. Rebuild after the backend has published a refreshed snapshot. The movie calendar covers Monday to Sunday in India Standard Time as of the build.

The snapshot has three arrays. `mobile` and `automobiles` entries use `title`, `summary`, `date` (YYYY-MM-DD), and `source` with `name` and an HTTPS `url`. `movies` entries use `title`, `date`, `channel` (`theatre` or `ott`), `venue`, and the same `source` object. Keep publisher articles, forum posts, images, posters and trailers out of this feed unless separately cleared for the intended use.
