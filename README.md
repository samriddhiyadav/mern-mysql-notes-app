# MERN + MySQL Notes App

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933.svg)](#tech-stack)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](#tech-stack)

A full-stack notes application with a React frontend and Express + MySQL backend, built to demonstrate practical CRUD architecture, client/server separation, and environment-driven configuration.

## Problem Statement

Simple note tools often skip production-grade concerns like API separation, persistent storage, and deployment flexibility. This project addresses those fundamentals with a clean full-stack baseline.

## Solution Overview

- React client for note creation and editing UX
- Express REST API for note CRUD operations
- MySQL persistence via parameterized queries
- Environment-based API/DB configuration for portability

## Architecture

```mermaid
graph LR
    U[User] --> C[React Client]
    C --> A[Express API]
    A --> D[(MySQL)]
```

## Tech Stack

- **Frontend**: React 19, Axios, React Scripts
- **Backend**: Node.js, Express 5, mysql2
- **Database**: MySQL
- **Runtime**: Node.js + MySQL

## Features

- Create, read, update, delete notes
- Simple inline edit workflow
- Client/server separation with CORS policy
- Health endpoint for service checks

## Project Structure

```text
mern-mysql-notes-app/
  client/
    src/
    public/
  server/
    server.js
    db.js
    models/Notes.js
    routes/notes.js
  docs/
    DEPLOYMENT.md
    API.md
    SECURITY.md
  tests/
    README.md
```

## Screenshots

Add screenshots in `docs/screenshots/`:
- `home.png`
- `notes-list.png`
- `edit-flow.png`

## Demo

- **Live URL**: `https://<your-demo-url>`
- **Demo GIF**: `docs/screenshots/demo.gif`

## Installation

1. Clone repository.
2. Copy `.env.example` to `.env` (root) and configure DB/API variables.
3. Install backend deps:
   `cd server && npm install`
4. Install frontend deps:
   `cd ../client && npm install`
5. Start backend:
   `cd ../server && npm run dev`
6. Start frontend:
   `cd ../client && npm start`

## Usage

1. Open client in browser (`http://localhost:3000`).
2. Add a note.
3. Edit or delete notes.
4. Verify API via `GET /health`.

## API Documentation

See [docs/API.md](./docs/API.md).

## Deployment Plan

Recommended split deployment:
- Frontend: **Vercel/Netlify**
- Backend: **Railway/Render**
- DB: managed MySQL

Steps: [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)

## Security Notes

See [docs/SECURITY.md](./docs/SECURITY.md).

## Future Improvements

- Add input validation (zod/joi/express-validator).
- Add pagination and search for notes.
- Add auth and per-user notes isolation.
- Add integration tests and API contract tests.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT License - see [LICENSE](./LICENSE).
