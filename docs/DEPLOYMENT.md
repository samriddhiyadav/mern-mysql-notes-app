# Deployment Guide (MERN + MySQL Notes App)

## Recommended Deployment Split

- **Frontend**: Vercel or Netlify
- **Backend**: Railway or Render
- **Database**: Managed MySQL service

## Steps

1. Deploy backend (`server`) first.
2. Set backend env vars: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `CLIENT_ORIGIN`, `PORT`.
3. Deploy frontend (`client`) and set `REACT_APP_API_URL` to backend URL.
4. Configure CORS `CLIENT_ORIGIN` to frontend domain.
5. Validate CRUD flow and `/health` endpoint.
