import 'reflect-metadata'; // We need this in order to use @Decorators

import config from '../config';
import express from 'express';

import Logger from './loaders/logger';
import * as https from "https";
import * as fs from "fs";
import path from "path";

async function startServer() {
  const app = express();

  await require('./loaders').default({ expressApp: app });

  const credentials = {
    key: fs.readFileSync(path.resolve('../certificates/server-key.pem'), 'utf8'),
    cert: fs.readFileSync(path.resolve('../certificates/server-cert.pem'), 'utf8')
  };

  const server = https.createServer(credentials, app);

  server.listen(config.port, () => {

    console.log("Server listening on port: " + config.port);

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
