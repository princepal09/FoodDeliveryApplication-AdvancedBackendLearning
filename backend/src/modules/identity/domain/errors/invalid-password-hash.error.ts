import { DomainError } from './domain.error.js';

export class InvalidPasswordHashError extends DomainError {
  constructor() {
    super('The Provided password hash is invalid');
  }
}
