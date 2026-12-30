# lihaz.me — Lihaz Ahmad portfolio

Static portfolio site (GitHub Pages, custom domain in `CNAME`) plus a small
Node/Express contact-form backend in `backend/` that emails submissions to the
site owner. GitHub Pages cannot run the backend, so it is deployed separately
on Render's free tier.

## Structure

- `index.html`, `style.css`, `script.js` — the site. Certificates, projects,
  achievements, socials, and FAQs are data arrays at the top of `script.js`;
  add entries there, no redesign needed.
- `backend/server.js` — `POST /api/contact`, `GET /api/health`. Rate limited
  (5 per 10 minutes per IP), honeypot spam field, CORS allowlist.
- `render.yaml` — Render Blueprint for the backend.
- `scripts/check-assets.mjs` — fails CI if a referenced file is missing or a
  localhost API URL ships to production.

## Run locally

Site: open `index.html` with any static server, e.g. `npx serve .`

Backend:

```bash
cd backend
npm install
cp env.example .env   # fill in SMTP_USER / SMTP_PASS (Gmail App Password)
npm start             # http://localhost:4000/api/health
npm test
```

For local form testing, temporarily point `CONTACT_API_URL` in `script.js` at
`http://localhost:4000/api/contact`. Do not commit that change.

## Deploy the backend (Render, free)

1. Render dashboard → New → Blueprint → connect this repository.
   `render.yaml` creates the `lihaz-contact-backend` free Web Service with
   root directory `backend`.
2. In the service's Environment settings, set `SMTP_USER` and `SMTP_PASS`
   (a Gmail **App Password**, never the account password, never committed).
3. Confirm `https://lihaz-contact-backend.onrender.com/api/health` returns
   `{"ok":true}`. If Render gave the service a different name, update
   `CONTACT_API_URL` in `script.js` to match.
4. Send a real test message from https://lihaz.me and confirm it arrives.

Note: Render's free tier sleeps when idle, so the first submission after a
quiet period can take up to a minute. The form tells visitors this.

## Notes

- Never commit `.env` or any password/token. `.gitignore` covers it.
- The honeypot `company` field must stay in the form.
- Run `node scripts/check-assets.mjs` and `cd backend && npm test` before
  merging. (A GitHub Actions workflow can automate this; it is not in the
  repo yet.)
