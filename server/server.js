const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const notesRouter = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(bodyParser.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mern-notes-api' });
});

app.use('/api/notes', notesRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
