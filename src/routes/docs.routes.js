import { Router } from 'express';
import express from 'express';
import crypto from 'crypto';
import openapiSpec from '../openapi.js';

// Try to resolve local swagger-ui assets from swagger-ui-dist. If available,
// we'll serve them under /api/v1/docs/assets and prefer them over the CDN.
let swaggerDistPath = null;
try {
  const pkg = await import('swagger-ui-dist');
  if (pkg && typeof pkg.getAbsoluteFSPath === 'function') {
    swaggerDistPath = pkg.getAbsoluteFSPath();
  } else if (pkg && pkg.default && typeof pkg.default.getAbsoluteFSPath === 'function') {
    swaggerDistPath = pkg.default.getAbsoluteFSPath();
  }
} catch (err) {
  // swagger-ui-dist not installed; we'll fall back to CDN
}

const router = Router();

router.get('/openapi.json', (_req, res) => {
  res.json(openapiSpec);
});

router.get('/docs', (_req, res) => {
  // Generate a per-request nonce and use it in a nonce-based CSP.
  const nonce = crypto.randomBytes(16).toString('base64');
  // Allow CDN for static assets and self; if using local assets we don't need CDN.
  const cspHosts = swaggerDistPath ? "'self'" : "'self' https://cdnjs.cloudflare.com";
  res.set(
    'Content-Security-Policy',
    `default-src 'self'; script-src ${cspHosts} 'nonce-${nonce}'; style-src ${cspHosts}; img-src 'self' data:;`
  );

  // If we have a local swagger dist, mount it under /api/v1/docs/assets
  if (swaggerDistPath) {
    router.use('/docs/assets', express.static(swaggerDistPath));
  }

  const cssHref = swaggerDistPath ? '/api/v1/docs/assets/swagger-ui.css' : 'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.19.1/swagger-ui.min.css';
  const jsHref = swaggerDistPath ? '/api/v1/docs/assets/swagger-ui-bundle.js' : 'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.19.1/swagger-ui-bundle.min.js';
  const cssTag = swaggerDistPath
    ? `<link rel="stylesheet" href="${cssHref}">`
    : `<link rel="stylesheet" href="${cssHref}" integrity="sha512-ytz2kGzjXv1c6D8+mQgH0xNCA2Da2i1xTU1j12yB6q+p/lodkQ5YgMc1STOCFcXpSfOK3QQj6YHdVQ2W5nk+OQ==" crossorigin="anonymous" referrerpolicy="no-referrer">`;

  const jsTag = swaggerDistPath
    ? `<script src="${jsHref}"></script>`
    : `<script src="${jsHref}" integrity="sha512-mw17+0KZ0SE1bH+gqD1jEKsNz1lP8GEx1L4GL1wUOGkzs8i2CZ3fevyiQZLRHFT3g0kUuL2gkIiIt6mUOlMmzA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>`;

  res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>SIAGA API Docs</title>
    ${cssTag}
  </head>
  <body>
    <div id="swagger-ui"></div>
    ${jsTag}
    <script nonce="${nonce}">
      window.onload = function () {
        SwaggerUIBundle({
          url: '/api/v1/openapi.json',
          dom_id: '#swagger-ui',
          presets: [SwaggerUIBundle.presets.apis],
          layout: 'BaseLayout'
        });
      };
    </script>
  </body>
</html>`);
});

export default router;
