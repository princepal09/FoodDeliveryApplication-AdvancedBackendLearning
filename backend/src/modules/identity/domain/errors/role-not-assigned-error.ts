import { DomainError } from './domain.error.js';

export class RoleNotAssignedError extends DomainError {
  constructor(role: string) {
    super(`User does not have the ${role} role assigned.`);
  }
}
