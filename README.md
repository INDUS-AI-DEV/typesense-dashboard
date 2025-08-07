# Typesense React Dashboard

A lightweight self-hosted dashboard similar to Typesense Cloud.

## Quickstart

```bash
# prereqs: Node 18+, npm
git clone <this zip> typesense-dashboard && cd typesense-dashboard
npm install
npm run dev
# open http://localhost:5173
```

Go to **Settings** tab in the app, enter your Typesense node (host/port/protocol) and API key.

## Build

```bash
npm run build
npm run preview
```

## Notes

- Admin key in browser is fine for local dev. For prod, put a proxy in front.
- Charts use Recharts, CRUD uses Radix Dialogs.
