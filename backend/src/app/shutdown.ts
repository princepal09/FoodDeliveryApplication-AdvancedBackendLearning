import { Server } from 'http';
import { container } from 'tsyringe';
import { DatabaseService } from '../infrastructure/database/database.service.js';
import { RedisService } from '../infrastructure/cache/redis.service.js';
import { ILogger } from '../shared/logger/logger.interface.js';
import { InfrastructureTokens } from '../infrastructure/container/index.js';

export const shutdown = (server: Server, signal: string): void => {
  const logger = container.resolve<ILogger>(InfrastructureTokens.Logger);
  logger.info(`${signal} recieved. Shutting down gracefully...`);

  server.close(async () => {
    logger.info('HTTP Server  closed');

    try {
      const databaseService = container.resolve(DatabaseService);
      const redisService = container.resolve(RedisService);

      await databaseService.disconnectDatabase();
      await redisService.disconnectRedis();
    } catch {
      process.exit(1);
    }

    process.exit(0);
  });
};
