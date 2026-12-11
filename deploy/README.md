# Production deploy (Docker)

The VPS runs the site as a container: an unprivileged nginx serving the
Vite build on `127.0.0.1:8080`. The host's nginx keeps TLS (Certbot) and
proxies `meteorologyclub.com` to it. The server holds no code, only
`~/Met_Club/deploy/frontend/compose.yml`, which CI copies there on every
deploy. The site has no data of its own, so there is no volume.

Image: `ghcr.io/arfan-ahmed-shohag/met-club-frontend:sha-<commit>` and `:latest`.
`VITE_API_URL` is baked in at build time from `.env.production`.

## How a deploy works

A merge into `main` runs `.github/workflows/deploy.yml`:

1. lint, tests and build;
2. builds the image and smoke-tests it (pull requests stop here);
3. pushes the image to GHCR;
4. copies `compose.yml` to the server, pulls the image and runs
   `docker compose up -d --wait frontend`. Compose replaces the old
   container. If the new one doesn't turn healthy, the job puts the previous
   image back and fails.

## One-time setup (moving from /var/www)

1. **sudo**: `sudo usermod -aG docker sys-admin`, then log in again. The
   backend setup needs this too.
2. Merge the PR. The deploy starts the container on `127.0.0.1:8080`. The
   live site is still served from `/var/www/met_club_frontend` until step 3.
   Check the container first: `curl -s http://127.0.0.1:8080/ | head`
3. **sudo**: in `/etc/nginx/sites-available/met_club_frontend`, in the
   `listen 443 ssl` server block, replace `root`, `index` and the
   `location /` block with:
   ```nginx
   location / {
       proxy_pass http://127.0.0.1:8080;
       proxy_http_version 1.1;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
   }
   ```
   Leave the Certbot lines alone. Then run `sudo nginx -t && sudo systemctl reload nginx`.
   To go back, restore the old block; `/var/www/met_club_frontend` still has
   the last build.
4. After a week without problems, remove `~/Met_Club/frontend` and the
   files in `/var/www/met_club_frontend`.

## Rollback

Pick a tag from `~/Met_Club/deploy/frontend/deployed-images.log`:

```sh
cd ~/Met_Club/deploy/frontend
IMAGE_TAG=sha-<commit> docker compose up -d --wait frontend
```
