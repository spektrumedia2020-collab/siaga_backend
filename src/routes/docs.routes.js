import { Router } from 'express';
import openapiSpec from '../openapi.js';

const router = Router();

router.get('/openapi.json', (_req, res) => {
  res.json(openapiSpec);
});

router.get('/docs', (_req, res) => {
  res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>SIAGA API Docs</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.19.1/swagger-ui.min.css" integrity="sha512-ytz2kGzjXv1c6D8+mQgH0xNCA2Da2i1xTU1j12yB6q+p/lodkQ5YgMc1STOCFcXpSfOK3QQj6YHdVQ2W5nk+OQ==" crossorigin="anonymous" referrerpolicy="no-referrer" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.19.1/swagger-ui-bundle.min.js" integrity="sha512-mw17+0KZ0SE1bH+gqD1jEKsNz1lP8GEx1L4GL1wUOGkzs8i2CZ3fevyiQZLRHFT3g0kUuL2gkIiIt6mUOlMmzA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    <script>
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
