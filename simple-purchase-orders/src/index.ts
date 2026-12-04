import app, { mockMode } from './app.js';
import { config } from './config.js';
import { startDigestScheduler } from './jobs/digest.js';

// Server-only startup: a long-lived process starts the digest scheduler,
// reconciles webhooks, and listens on a port. None of that applies on Vercel,
// where api/index.ts serves the app as a serverless function instead, so all
// three are guarded behind the VERCEL check.
if (!process.env.VERCEL) {
  startDigestScheduler();

  // Ensure webhooks are registered (handles cases where webhooks were added
  // after shop install — the Shopify library only reconciles on OAuth).
  // Runs async, doesn't block startup.
  if (!mockMode) {
    import('./shopify/ensureWebhooks.js')
      .then((m) => m.ensureWebhooksRegistered())
      .catch((err) => console.error('[app] Webhook registration failed:', err));
  }

  app.listen(config.port, () => {
    console.log(`[app] listening on port ${config.port} (${mockMode ? 'mock' : 'shopify'} mode)`);
  });
}

export default app;
