import { RedisService } from '../infrastructure/cache/redis.service.js';
import { DatabaseService } from '../infrastructure/database/database.service.js';
import { logger } from '../shared/logger/logger.js';
import { container } from 'tsyringe';
export const bootstrap = async (): Promise<void> => {
  logger.info('Bootstrapping application...');

  const databaseService = container.resolve(DatabaseService);
  const redisService = container.resolve(RedisService);

  await databaseService.connectDatabase();
  await redisService.connectRedis();

  logger.info('Application Bootstrapped Successfully');
};
