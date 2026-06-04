Frontend README
=================

This document explains the frontend environment variables and how to run the project locally.

1) Environment file
-------------------
Create a `.env` file in the project root (example provided in `.env.example`). Fill values as below:

- `VITE_API_BASE_URL` - Base URL of the backend API. Default: `http://localhost:5000/api`.
- `VITE_APP_NAME` - App display name (optional).
- `VITE_EMAIL_KEY` - LocalStorage key used to persist the email between login and OTP steps. Default: `email`.
- `VITE_TOKEN_KEY` - LocalStorage key used to store the auth token returned after OTP verification. Default: `token`.
- `VITE_DEFAULT_AVATAR` - Default avatar URL used in the UI (optional).

Example `.env` (already included):

VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Productr
VITE_EMAIL_KEY=email
VITE_TOKEN_KEY=token
VITE_DEFAULT_AVATAR=https://i.pravatar.cc/40

2) How the frontend uses these values
-------------------------------------
- The frontend axios instance reads `VITE_API_BASE_URL` to call the backend (`src/api/api.js`).
- The login flow stores the email under the key `VITE_EMAIL_KEY` in `localStorage` so the OTP page can retrieve it.
- On successful OTP verification the returned `token` is stored under the key `VITE_TOKEN_KEY`.

3) Run the frontend locally
---------------------------
From the project root run:

```bash
npm install
npm run dev
```

This will start the Vite development server (default port 5173). Ensure your backend is running and `VITE_API_BASE_URL` points to it.

4) Running the backend (quick guide)
-----------------------------------
From the backend folder:

```bash
cd server
npm install
npm start
```

The default backend port is 5000. If you change the backend port, update `VITE_API_BASE_URL` in the frontend `.env`.

5) Notes and troubleshooting
----------------------------
- If you change any `VITE_` variables, restart the Vite dev server for changes to take effect.
- Do not commit secrets to source control. `.env.example` documents keys but keep actual `.env` local or in your CI/CD secrets store.

If you want, I can also add a small script to validate required env variables at startup. Tell me if you'd like that.
