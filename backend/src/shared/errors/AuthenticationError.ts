import { AppError } from './AppError.js';

export class AuthenticationError extends AppError {
  constructor(message: string) {
    super((message = 'Authentication Required'), 401, 'AUTHENTICATION_REQUIRED', true);
  }
}
