# Backend: Pi sign-in verification

This service verifies the short-lived access token returned by `Pi.authenticate()` against Pi's official `GET https://api.minepi.com/v2/me` endpoint.

## Run locally
- Node.js 20 or newer
- Copy `.env.example` to `.env` and set `ALLOWED_ORIGIN` to the exact frontend origin.
- Run `npm start`.

The health endpoint is `GET /health`. The frontend sends the Pi access token in the Authorization header to `POST /api/auth/verify`. The service returns only the verified Pi UID and username.

## Deployment notes
GitHub Pages hosts static files only; it cannot run this Node.js service. Deploy this folder to a separate Node.js host, then configure the frontend to call that backend URL and configure CORS for the exact GitHub Pages origin. Do not deploy or publish until the owner reviews and approves the hosting provider and settings.

## Security
- No Server API Key is required for the user-scoped `/me` verification endpoint.
- Never add a Pi Server API Key, wallet passphrase, private key, or recovery phrase to this repository.
- The access token is not logged or persisted by this service.
- This starter does not create a durable app session or store user profiles.
- The in-memory rate limiter resets when the process restarts; use host-level protection for production.
