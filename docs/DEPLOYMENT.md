# Deployment checklist

There is no verified new HFG live URL yet. The earlier [SIH prototype](https://res-q-med-hospital-emergency.vercel.app) may not have HFG code. Never label that URL as the new deployment.

1. Create or select one Firebase project. Enable phone authentication and authorised domains; create Firestore and Cloud Storage.
2. Review and deploy [`firebase/firestore.rules`](../firebase/firestore.rules), indexes and [`firebase/storage.rules`](../firebase/storage.rules) using [`firebase/firebase.json`](../firebase/firebase.json). Verify the project ID and paths first.
3. Set `ELEVENLABS_API_KEY` with `firebase functions:secrets:set ELEVENLABS_API_KEY`. Configure an authorised `ELEVENLABS_VOICE_ID`. Optional Gemini and Maps keys remain server-side.
4. Install/build `backend/functions` and deploy the Functions to the same Firebase project. Verify authenticated `assistant`, `voiceTranscribe`, `voiceSpeak` and `nearbyHospitals` paths.
5. Configure Vercel with `frontend/` as root, `npm run build`, `dist/` output, the public `VITE_FIREBASE_*` browser values and `VITE_FUNCTIONS_ORIGIN`. Its `vercel.json` handles SPA routes.
6. On the new URL, test sign-in, one synthetic patient, Kaya text and live voice with consent, manual SOS cancellation, one test Firestore incident in a controlled environment, staff portal updates and medical file permissions. Check mobile layout and browser console.
7. Add the verified URL to README and GitHub About only after these checks pass. Do not use real medical data for the smoke test.

No cloud service-level uptime or auto-scaling performance figure has been measured for this project. Firebase/Vercel provide cloud deployment patterns; the team's operational claim should be limited to what it tested.
