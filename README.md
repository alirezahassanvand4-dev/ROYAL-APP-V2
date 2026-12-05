# ROYAL APP V2

A fresh React + Vite Telegram Mini App scaffold with Netlify Functions.

## Run locally
1. Install Node.js 20+
2. `npm install`
3. Copy `.env.example` to `.env` and fill the public Supabase values.
4. `npm run dev`

## Deploy
Connect this repository to Netlify. Build command: `npm run build`; publish directory: `dist`.
Set the environment variables from `.env.example` in Netlify.

## Security
- `TELEGRAM_BOT_TOKEN`, `SUPABASE_SERVICE_ROLE_KEY`, and `LIVEKIT_API_SECRET` are server-only.
- Never put server secrets in VITE_ variables or frontend code.
- Telegram auth endpoint validates raw Mini App `initData` server-side.
- This is the clean foundation, not a finished production release: database profile provisioning, LiveKit token issuance, room authorization, media search/provider integration, and RLS policies still need to be implemented and tested against the actual project schema and chosen media provider.
