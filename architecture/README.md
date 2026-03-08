# Architecture Notes

## Components

- React client (`client/src/*`)
- Express API (`server/server.js`, `server/routes/*`)
- MySQL model layer (`server/models/Notes.js`, `server/db.js`)

## Data Flow

1. User action from React UI.
2. Axios request to Express route.
3. Route delegates to model with parameterized SQL.
4. Response returns to UI and state updates.
