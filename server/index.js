import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createApp } from './app.js';
import { initDatabase, getDbEngine } from './db.js';

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

// Serve built React frontend in production / full-stack mode
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `JanNigrani server running on http://localhost:${PORT} (DB: ${getDbEngine()})`
      );
    });
  })
  .catch((err) => {
    console.error('Failed to start JanNigrani server:', err);
    process.exit(1);
  });
