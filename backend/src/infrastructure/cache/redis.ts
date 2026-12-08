import { Redis, type RedisOptions } from 'ioredis';
import { env } from '../../app/config/env.config.js';

export const redisConnection: RedisOptions = {
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  lazyConnect: true,
  enableReadyCheck: true,
  maxRetriesPerRequest: null,
};

export const redis = new Redis(redisConnection);

// redis.on("connect", () => {
//   logger.info("Redis connected successfully");
// });
// redis.on("error", (error) => {
//   logger.error({
//     status: false,
//     message: "Redis connection error",
//     error,
//   });
// });

export default redis;
