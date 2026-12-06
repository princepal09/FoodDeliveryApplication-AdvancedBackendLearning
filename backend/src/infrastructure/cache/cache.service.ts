import redis from './redis.js';
import { logger } from '../../shared/logger/logger.js';

class CacheService {
  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await redis.get(key);

      if (value === null) {
        return null;
      }

      return JSON.parse(value) as T;
    } catch (error) {
      logger.error({ error, key }, 'Failed to get cached value');
      return null;
    }
  }

  async set<T>(key: string, value: T, ttlInSeconds?: number): Promise<void> {
    try {
      const serialized = JSON.stringify(value);

      if (serialized === undefined) {
        throw new TypeError('Cache value must be JSON serializable');
      }

      if (ttlInSeconds !== undefined) {
        await redis.set(key, serialized, 'EX', ttlInSeconds);
      } else {
        await redis.set(key, serialized);
      }
    } catch (error) {
      logger.error({ error, key }, 'Failed to set cached value');
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await redis.del(key);
    } catch (error) {
      logger.error({ error, key }, 'Failed to delete cached value');
      throw error;
    }
  }

  async exists(key: string): Promise<boolean> {
    try {
      return (await redis.exists(key)) === 1;
    } catch (error) {
      logger.error({ error, key }, 'Failed to check cache key');
      throw error;
    }
  }

  async expire(key: string, ttlInSeconds: number): Promise<void> {
    try {
      await redis.expire(key, ttlInSeconds);
    } catch (error) {
      logger.error({ error, key }, 'Failed to set cache expiration');
      throw error;
    }
  }

  async increment(key: string): Promise<number> {
    try {
      return await redis.incr(key);
    } catch (error) {
      logger.error({ error, key }, 'Failed to increment cache value');
      throw error;
    }
  }
}

export const cacheService = new CacheService();
