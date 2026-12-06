import { logger } from '../../shared/logger/logger.js';
import redis from './redis.js';

export const connectRedis = async () => {
  try {
    logger.info('Connecting to redis...');

    await redis.connect();

    logger.info('Connected to redis successfully');
  } catch (error) {
    logger.fatal({ error }, 'Failed to connect to Redis');
    throw error;
  }
};

export const disconnectRedis = async (): Promise<void> => {
  try {
    logger.info('Disconnecting from redis...');
    await redis.quit();
    logger.info('Redis disconnected successfully.');
  } catch (error) {
    logger.fatal({ error }, 'Failed to disconnect redis gracefully');
    throw error;
  }
};
