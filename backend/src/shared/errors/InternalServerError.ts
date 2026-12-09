import { AppError } from './AppError.js';

export class InternalServerError extends AppError {
  constructor(message: string) {
    super((message = 'Internal Server Error'), 500, 'INTERNAL_SERVER_ERROR', true);
  }
}
