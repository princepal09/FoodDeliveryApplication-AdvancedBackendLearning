import { AppError } from './AppError.js';

export class ValidationError extends AppError {
  constructor(message: string) {
    super((message = 'Validation failed'), 400, 'VALIDATION_ERROR', true);
  }
}
