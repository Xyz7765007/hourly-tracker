# Voxelised War Room

Daily task checklist with real-time monitoring via Vercel Blob storage.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import the repo
3. Add environment variable: `BLOB_READ_WRITE_TOKEN` = your Vercel Blob token
4. Deploy

## Setup

1. Open the deployed URL
2. Enter a room code (e.g. `vox80l`)
3. Click "Copy Monitor Link" → send to your friend (ONE TIME only)
4. Friend opens the link → sees your progress auto-refresh every 10 seconds

## Files

- `public/index.html` — Frontend checklist
- `api/state.js` — Serverless API route (reads/writes Vercel Blob)
- `package.json` — Dependencies (@vercel/blob)
- `vercel.json` — Vercel config
