# MERN OAuth Unsplash

Full-stack MERN app with OAuth (Google, GitHub, Facebook) and Unsplash search. Authenticated users can search images, see personal history, and view top searches.

## Structure
- `client/` React (Vite)
- `server/` Express + MongoDB + Passport (sessions)

## Prerequisites
- Node 18+
- MongoDB running locally or Atlas URI
- OAuth credentials:
  - Google OAuth 2.0 (Authorized redirect URI: `http://localhost:4000/auth/google/callback`)
  - GitHub OAuth App (Callback URL: `http://localhost:4000/auth/github/callback`)
  - Facebook App (Valid OAuth Redirect URI: `http://localhost:4000/auth/facebook/callback`)
- Unsplash Access Key

## Setup
1) Install dependencies
```powershell
# from project root
npm install --prefix server
npm install --prefix client
```

2) Configure environment
- Copy `.env.example` to `.env` in both `server/` and `client/`.
- Fill values:

`server/.env`
```
MONGO_URI=mongodb://127.0.0.1:27017/mern_oauth_unsplash
SESSION_SECRET=change_me
CLIENT_URL=http://localhost:5173
SERVER_PORT=4000
SERVER_BASE_URL=http://localhost:4000
UNSPLASH_ACCESS_KEY=YOUR_UNSPLASH_KEY
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
FACEBOOK_APP_ID=...
FACEBOOK_APP_SECRET=...
```

`client/.env`
```
VITE_SERVER_URL=http://localhost:4000
```

3) Run
```powershell
# Terminal 1
npm run dev --prefix server

# Terminal 2
npm run dev --prefix client
```
- App URL: `http://localhost:5173`
- Backend: `http://localhost:4000`

## Notes
- Sessions are cookie-based; client requests include credentials.
- Only authenticated users can call `POST /api/search` and `GET /api/history`.
- Top searches is public: `GET /api/top-searches`.
