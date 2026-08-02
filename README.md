# Rendera

Turn a 2D floor plan into a photorealistic 3D interior render, powered by
Gemini image generation.

Upload a floor plan → a Cloud Function reads the layout and generates a
render with Gemini → the result lands back in your dashboard.

## Stack

- **Frontend:** React + TypeScript + Vite + Tailwind CSS v4, React Router
- **Auth:** Firebase Authentication (email/password + Google)
- **Database:** Firestore (`projects` collection)
- **Storage:** Firebase Storage (floor plans + generated renders)
- **Generation:** Firebase Cloud Functions (2nd gen) + Gemini API (`@google/genai`)
- **Hosting:** Firebase Hosting
- **CI/CD:** GitHub Actions → Firebase deploy on push to `main`

## Project structure

```
src/                 React app
  components/        Shared UI (Navbar, Button, UploadDialog, ...)
  pages/              Route components (Home, Login, Signup, Dashboard, ProjectDetail)
  lib/                firebase.ts (auth), firebase-data.ts (firestore/storage),
                       AuthContext.tsx, projects.ts, types.ts
functions/           Cloud Functions (separate TS project, own package.json)
  src/index.ts        Firestore-triggered generateRender function
  src/lib/gemini.ts   Gemini API call
  src/lib/storage.ts  Admin-SDK download-URL helper
design-system/       Persisted design tokens (ui-ux-pro-max skill output)
firestore.rules, storage.rules, firestore.indexes.json
firebase.json         Hosting/Functions/Firestore/Storage config + emulator ports
.github/workflows/deploy.yml
```

## Local setup

1. **Install deps:**
   ```bash
   npm install
   cd functions && npm install && cd ..
   ```
2. **Firebase project:** create one at [console.firebase.google.com](https://console.firebase.google.com),
   enable Authentication (Email/Password + Google), Firestore, Storage, and
   upgrade to the Blaze plan (required for Cloud Functions 2nd gen — usage
   stays within the free tier for normal use).
3. **Link the CLI to your project:**
   ```bash
   firebase login
   firebase use --add   # select your project, alias it "default"
   ```
4. **Frontend env:** copy `.env.example` to `.env.local` and fill in the
   Firebase config values from Project Settings → General → Your apps.
5. **Gemini API key:** get a free key at
   [aistudio.google.com/apikey](https://aistudio.google.com/apikey), then
   set it as a Cloud Functions secret (never put this in a `VITE_`-prefixed
   var — it must stay server-side):
   ```bash
   firebase functions:secrets:set GEMINI_API_KEY
   ```

## Running locally

```bash
# Terminal 1 — frontend
npm run dev

# Terminal 2 — backend emulators (Auth, Firestore, Storage, Functions)
# Use the demo- project (no billing, no real GCP project needed) rather
# than the real project ID, so local testing never touches production data.
firebase emulators:start --project demo-rendera
```

For the frontend to talk to emulators instead of the real project, set
`VITE_USE_EMULATORS=true` in `.env.local` (see `.env.example`).

The Firebase emulator UI runs at `http://localhost:4000`.

## Deploying

Manual deploy:
```bash
npm run build
firebase deploy
```

CI/CD: pushing to `main` runs `.github/workflows/deploy.yml`, which
builds and deploys automatically. It needs these GitHub Actions secrets:

| Secret | Where to get it |
|---|---|
| `VITE_FIREBASE_*` (6 values) | Firebase Console → Project Settings → General |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_TOKEN` | `firebase login:ci` (run in your own terminal) |

Note: `firebase login:ci` is soft-deprecated in favor of a service-account
key, but this project's GCP org has key creation disabled by policy
("Secure by Default"), so the CI token is the practical option here.

The `GEMINI_API_KEY` secret lives in Firebase Secret Manager (set via
`firebase functions:secrets:set`), not in GitHub — it's only needed at
Cloud Functions runtime, never at build time.

## MVP scope

Built: auth, floor-plan upload, one Gemini-powered generation pipeline,
per-user dashboard with live status, project detail view.

Deliberately not built yet: global community feed, side-by-side
compare-designs tool, multi-model selection.
