# Workflows

`deploy.yml` signs in like nando-web's: through Workload Identity Federation (no JSON keys), as the same deploy service account, reading the same repo variables. The one-off GCP setup (service, accounts, domain) is nando-server#333.

## pr.yml: PR checks

- `image` builds the site's image and runs `deploy/check.sh` against it, catching a broken Dockerfile or nginx config before merge.
- The loop waits for nginx to render its config and start.
- Lesson content isn't checked here: it's checked with Playwright, by the rules in `CLAUDE.md`.

## deploy.yml: Deploy

- Deploys `main` to the Cloud Run service `nando-learning`, served at `learning.nanders.app` (nando-server's ADR 0023), one at a time, in merge order.
- The registry host is the first part of `GCP_AR_REPO`.
- The service, its runtime service account and public access were set up once by the Owner; a deploy only swaps the image.
- The smoke check compares the served `index.html` with the image's, then runs `deploy/check.sh`. It uses the service's own run.app URL, not `learning.nanders.app`, so the first deploy passes while the domain's certificate is still being issued.
