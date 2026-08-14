# Deploying to GitHub Pages

You have two easy options. Option A (github.io user/org site) gives you a clean
`https://<username>.github.io/` URL. Option B (project site) is faster to set up
alongside other repos and lives at `https://<username>.github.io/<repo-name>/`.

## Option A — Dedicated repo, project site (recommended for a prototype)

1. Create a new repository on GitHub, e.g. `sd39-dfl-site` (public).
2. On your machine, from this folder:
   ```
   git init
   git add .
   git commit -m "Initial SD39 DFL prototype site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sd39-dfl-site.git
   git push -u origin main
   ```
3. On GitHub: go to the repo → **Settings** → **Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch".
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. Wait ~1 minute, then your site is live at:
   `https://<your-username>.github.io/sd39-dfl-site/`

## Option B — Your personal `<username>.github.io` root site

If you want it at the bare `https://<your-username>.github.io/` URL:

1. Create a repo named **exactly** `<your-username>.github.io`.
2. Push this folder's contents to that repo's `main` branch (same git commands as above).
3. GitHub Pages auto-publishes root user sites — no extra settings needed, usually live within a minute at `https://<your-username>.github.io/`.

Note: a `<username>.github.io` repo can only host one site per account, so use
Option A if you (or the SD39 org) already have a GitHub Pages site.

## Custom domain later
If you eventually want `dflsd39.org` to point here instead of WordPress:
add a `CNAME` file containing just `dflsd39.org` to the repo root, then update
your domain's DNS records to point at GitHub Pages (GitHub's docs walk through
the A/ALIAS records needed). Do this only once you're ready to fully replace
the current site.
