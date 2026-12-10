import { DomainError } from './domain.error.js';

export class RefreshSessionRevokedError extends DomainError {
  constructor() {
    super(` Refresh Session is revoked`);
  }
}
