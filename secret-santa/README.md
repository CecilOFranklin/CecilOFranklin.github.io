# Secret Santa

A small Secret Santa site, run as one Cloudflare Worker with static assets and a D1 database.

**How it works**

1. The organizer opens the site, enters everyone's names (one per line) and clicks **Draw names**.
2. The draw runs on the server. Nobody draws themselves, and every valid assignment is equally likely.
3. The organizer gets one private link per person and sends each link to its owner.
   The organizer's page shows only names and links, never who drew whom.
4. Each person opens their link to see who they're buying for, read that person's wishlist,
   and write their own wishlist (which only the person who drew them sees).

**Other groups:** extra pages such as `/cohort-2` serve the same page with that group's names
filled in, and keep their own saved draw in the organizer's browser, so the page at `/` still shows
its own links. To add one, add its path to `src/pages.js`, to `COHORTS` in `public/index.html`
(with its names), and to `run_worker_first` in `wrangler.jsonc`.

Links look like `https://<site>/#t=<token>`. The token is 128 random bits and sits in the URL
fragment, so it isn't sent in page requests or Referer headers; the page sends it to the API
in an `Authorization` header.

## Layout

| Path | What it is |
| --- | --- |
| `public/index.html` | The whole front end (organizer and participant views) |
| `src/worker.js` | API: `POST /api/draw`, `GET /api/me`, `PUT /api/me/wishlist` |
| `src/draw.js` | The draw, name checks and token generation |
| `migrations/` | D1 schema (`wrangler d1 migrations` format) |
| `test/` | Unit tests for the draw (`npm test`) |

There are no secrets or environment variables to set.

## Run locally

```sh
cd secret-santa
npm install
npm run migrate:local
npm run dev            # http://localhost:8787
npm test
```

## Deploy

`wrangler.jsonc` names the Worker `secret-santa` and binds the D1 database `secret-santa` as `DB`.

```sh
npx wrangler login
npm run migrate:remote   # wrangler d1 migrations apply DB --remote
npm run deploy           # wrangler deploy
```

**Live deployment:** the site at https://secret-santa.cecilofranklin.workers.dev was deployed with
`npx wrangler deploy -c wrangler.inline.jsonc`, which builds the page into the Worker
(`src/entry-inline.js`) instead of uploading it as a static asset. The API token used for deploys
couldn't upload assets. Both configs serve the same page and API.

This folder is excluded from the GitHub Pages (Jekyll) build in `_config.yml`; it is served by Cloudflare only.
