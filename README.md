# Wren & Ash — Cafe Website

Landing page + online ordering for a cafe. React/Vite frontend, Node/Express + Firebase backend, Groq-powered menu assistant.

## Structure

```
cafe-website/
├── frontend/     React + Vite + Tailwind + Framer Motion
└── backend/      Node + Express + Firebase Firestore + Groq
```

## 1. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
# set VITE_API_URL to your backend URL (http://localhost:5000 for local dev)
npm run dev
```

Runs at `http://localhost:5173`.

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:
- `GROQ_API_KEY` — from console.groq.com
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` — from a Firebase service account key (Project Settings → Service Accounts → Generate new private key)
- `CLIENT_URL` — your deployed frontend URL (for CORS)

```bash
npm run dev
```

Runs at `http://localhost:5000`.

## 3. Firestore setup

In the Firebase console, create a Firestore database. The backend will create the `orders` collection automatically on the first order — no manual setup needed.

## 4. Deploy

**Frontend → Vercel**
- Import the `frontend` folder as the project root
- Build command: `npm run build`, output dir: `dist`
- Add env var `VITE_API_URL` = your Render backend URL

**Backend → Render**
- New Web Service, root directory `backend`
- Build command: `npm install`, start command: `npm start`
- Add all the env vars from `.env.example` in the Render dashboard
- Once deployed, update `CLIENT_URL` to your Vercel URL and redeploy

## Notes

- The menu lives in `frontend/src/data/menu.js` — edit it directly to add/remove items and prices. The chat assistant's menu knowledge in `backend/routes/chat.js` (`MENU_CONTEXT`) should be kept in sync with it.
- Checkout currently records the order in Firestore with status `received` — there's no payment gateway wired up (pay-at-counter model). Razorpay/Stripe can be added to `Checkout.jsx` + a new backend route if you want online payment.
- Free-tier Render services spin down when idle, so the first chat/order request after inactivity may take ~30s to respond — same keep-alive pattern you used for SmartChef AI applies here if you want to avoid that.
