# API Documentation

## Base URL

`http://localhost:5000`

## Endpoints

### GET /health
Returns service health.

### GET /api/notes
Returns all notes.

### POST /api/notes
Creates a note.

Body:
```json
{ "title": "Sample", "content": "Text" }
```

### PUT /api/notes/:id
Updates a note by id.

### DELETE /api/notes/:id
Deletes a note by id.
