import { AppError } from './AppError.js';

export class CacheSerializationError extends AppError {
  constructor(message: string, cause?: unknown) {
    super(
      (message = 'Cache Serialization/deserialization failed'),
      500,
      'CACHE_SERIALIZATION_ERROR',
      true,
    );
    this.cause = cause;
  }
}
