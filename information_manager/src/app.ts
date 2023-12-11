import 'reflect-metadata'; // We need this in order to use @Decorators

import config from '../config';

import express from 'express';

import Logger from './loaders/logger';
import * as fs from "fs";
import * as https from "https";

async function startServer() {
  const app = express();

  await require('./loaders').default({ expressApp: app });

  // -- mute cors and options errors --
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'https://localhost:4200');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Access-Control-Allow-Credentials', 'true');

    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  });
  // ----------------------------------

  // ---- https server ----
  // credential warnings
  if (process.env.key === undefined) Logger.warn("[https] No SSL key provided, using default");
  if (process.env.cert === undefined) Logger.warn("[https] No SSL certificate provided, using default");

  const credentials = {
    key: fs.readFileSync(config.key, 'utf8'),
    cert: fs.readFileSync(config.cert, 'utf8')
  }

  const httpsServer = https.createServer(credentials, app);

  httpsServer.listen(config.port, () => {
    Logger.info(`
      ################################################
      🛡️  Server listening on port: ${config.port} 🛡️
      ################################################
    `);
  })
    .on('error', (err) => {
      Logger.error(err);
      process.exit(1);
      return;
    });
}

startServer();
