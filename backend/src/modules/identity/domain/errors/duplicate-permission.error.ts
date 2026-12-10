import { DomainError } from './domain.error.js';

export class DuplicatePermissionError extends DomainError {
  constructor(permission: string) {
    super(`Permission already ${permission} already exists.`);
  }
}
