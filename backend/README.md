# Backend: Pi sign-in verification

This service verifies the short-lived access token returned by `Pi.authenticate()` against Pi's official `GET https://api.minepi.com/v2/me` endpoint.

## Run locally
- Node.js 20 or newer.
- Copy `.env.example` to `.env` and set `ALLOWED_ORIGIN` to the exact frontend origin.
- Run `npm start`.

The health endpoint is `GET /health`. The frontend sends the Pi access token in the Authorization header to `POST /api/auth/verify`. The service returns only the verified Pi UID and username.

## Free hosting blueprint (prepared, not deployed)
The repository root contains `render.yaml`, a Render Blueprint for this Node.js API:
- Service type: Web Service
- Runtime: Node.js 20
- Plan: Free
- Root directory: `backend`
- Health check: `/health`

To deploy, the repository owner must sign in to the hosting provider, review the Blueprint, and explicitly create the service. If an account's age or consent rules require an adult, a parent/guardian must handle that step; do not bypass provider rules.

During service creation, set `ALLOWED_ORIGIN` to the exact HTTPS origin of the deployed frontend (no trailing slash). The backend URL is not known until the host creates the service. After deployment, check `https://YOUR-SERVICE-URL/health` and expect JSON with `ok: true`.

Important free-plan limitations: the service may sleep after 15 minutes without traffic and can take about a minute to wake. It is suitable for a prototype/test, not guaranteed always-on production. The free service has an ephemeral filesystem; do not store important data there. See Render's current limits: https://render.com/docs/free.

## Connect the frontend
After the backend is deployed and its HTTPS URL is known, set `window.PI_DASHBOARD_API_BASE` in the frontend's `config.js` to that exact origin. Then set the Pi Developer Portal redirect URI to the final HTTPS frontend URL. Do not guess either URL.

GitHub Pages hosts static files only; it cannot run this Node.js service. The backend must be hosted separately. No hosting service has been created by this repository change.

## Security
- No Server API Key is required for the user-scoped `/me` verification endpoint.
- Never add a Pi Server API Key, wallet passphrase, private key, or recovery phrase to this repository.
- The access token is not logged or persisted by this service.
- This starter does not create a durable app session or store user profiles.
- The in-memory rate limiter resets when the process restarts; use host-level protection for production.
