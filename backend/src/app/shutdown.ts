import { Server } from 'http';
import { logger } from '../shared/logger/logger.js';

export const shutdown = (server: Server, signal: string): void => {
  logger.info(`${signal} recieved. Shutting down gracefully...`);

  server.close(() => {
    logger.info('HTTP Server  closed');

    process.exit(0);
  });
};
