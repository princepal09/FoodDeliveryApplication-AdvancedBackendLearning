import { logger } from '../../shared/logger/logger.js';

export class CacheMetrics {
  recordHit(key: string): void {
    logger.debug({ key }, 'Cache Hit');
  }
  recordMiss(key: string): void {
    logger.debug({ key }, 'Cache Miss');
  }
  recordSet(key: string): void {
    logger.debug({ key }, 'Cache Set');
  }
  recordDelete(key: string): void {
    logger.debug({ key }, 'Cache Delete');
  }
  recordExists(key: string): void {
    logger.debug({ key }, 'Cache Exists');
  }
  recordIncrement(key: string): void {
    logger.debug({ key }, 'Cache Incremented');
  }
  recordExpire(key: string, ttlInSeconds:number): void {
    logger.debug({ key, ttlInSeconds }, 'Cache Expiry set');
  }
  recordFailure(operation: string, key: string, error: unknown): void {
    logger.warn(
      {
        operation,
        key,
        error,
      },
      'Cache Operation Failed',
    );
  }
  recordLatency(operation: string, key: string, durationMs: number): void {
    logger.debug(
      {
        operation,
        key,
        durationMs,
      },
      'Cache Latency',
    );
  }
  
}

export const cacheMetrics = new CacheMetrics();
