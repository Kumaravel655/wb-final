# Deploying thewealthbridge.in

## Why pages showed a giant blue logo and no styling (30 Nov 2026)
The live server (nginx on Ubuntu) was running the **Vite development server** (`npm run dev`) behind nginx. You can
see it from the page source: `<script type="module" src="/@vite/client">`. In development mode the stylesheet is
injected by JavaScript after the page loads, so on each click the page first appears unstyled (the logo is an
SVG with no size, so it fills the screen). The dev server also exposes the source code and `package.json`.

The fix is to serve the **finished build**: plain HTML files with the stylesheet linked in the `<head>`.

## Steps on the server (about 10 minutes)
1. Stop the dev server. If it runs under pm2: `pm2 list`, then `pm2 delete <name>`. If it runs in a screen/tmux
   session or a systemd service, stop that instead.
2. Upload `wealthbridge-upload-step5.zip` and unzip it into the web folder:
   ```
   sudo mkdir -p /var/www/thewealthbridge.in
   sudo unzip -o wealthbridge-upload-step5.zip -d /var/www/thewealthbridge.in
   ```
   The folder must contain `index.html`, `assets/`, `sitemap.xml` directly (not inside a `dist/` subfolder).
3. Install the nginx site from `deploy/nginx-thewealthbridge.conf` (keep the certificate paths Certbot created),
   then `sudo nginx -t && sudo systemctl reload nginx`.
4. For the enquiry form, install PHP-FPM (`sudo apt install php-fpm`) and set the socket name in the config.
   Without PHP the form falls back to WhatsApp.
5. Check: open https://thewealthbridge.in/about/ and view the source. It must **not** contain `@vite/client`,
   and it should link `/assets/build/...css`.

## Every page shows the home page (5 Dec 2026)
Do **not** serve `dist/` with `serve -s` (single-page mode): it answers every folder URL (`/about/`, `/contact/`, …)
with the root `index.html`, so the address changes but the home page banner stays. Use `node server.cjs` below
(or nginx serving the files directly). Check: `curl -s https://thewealthbridge.in/about/ | grep '<title>'` must say "About".

## Alternative: Node only
`npm ci && npm run build && PORT=3000 node server.cjs`, kept alive with pm2, with nginx proxying to port 3000.
This serves the same build, with the redirects built in. The enquiry form still needs PHP or another handler.

## Updating later
Build on any computer with Node 18+ (`npm run build`, then `npm run qa`), zip the contents of `dist/`, and repeat step 2.
