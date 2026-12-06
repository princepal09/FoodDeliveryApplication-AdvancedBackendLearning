import { Server } from 'http';
import { logger } from '../shared/logger/logger.js';
import { disconnectDatabase } from '../infrastructure/database/database.service.js';
import { disconnectRedis } from '../infrastructure/cache/redis.service.js';

export const shutdown = (server: Server, signal: string): void => {
  logger.info(`${signal} recieved. Shutting down gracefully...`);

  server.close(async () => {
    logger.info('HTTP Server  closed');

    try {
      await disconnectDatabase();
      await disconnectRedis();
    } catch {
      process.exit(1);
    }

    process.exit(0);
  });
};
