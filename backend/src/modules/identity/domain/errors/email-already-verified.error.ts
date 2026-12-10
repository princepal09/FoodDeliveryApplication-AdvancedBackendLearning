import { DomainError } from './domain.error.js';

export class EmailAlreadyVerifiedError extends DomainError {
  constructor(email: string) {
    super(`${email} already verified`);
  }
}
