// Alternative entry point that serves the page from inside the Worker instead of
// via static-asset upload. The live site was deployed this way because the
// API token used for deploys couldn't upload assets. Use with wrangler.inline.jsonc.
import worker from './worker.js';
import html from '../public/index.html';
import { isCohortPage } from './pages.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) return worker.fetch(request, env, ctx);
    if (url.pathname === '/' || url.pathname === '/index.html' || isCohortPage(url.pathname))
      return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
    return new Response('Not found', { status: 404 });
  },
};
