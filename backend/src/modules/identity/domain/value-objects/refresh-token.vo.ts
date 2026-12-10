import { RefreshSessionExpiredError, RefreshSessionRevokedError } from '../errors/index.js';

export class RefreshToken {
  private readonly tokenHash: string;
  private readonly createdAt: Date;
  private readonly expiresAt: Date;
  private readonly revokedAt: Date | null;

  constructor(
    tokenHash: string,
    createdAt: Date = new Date(),
    expiresAt: Date,
    revokedAt: Date | null,
  ) {
    this.tokenHash = tokenHash;
    this.expiresAt = expiresAt;
    this.createdAt = new Date();
    this.revokedAt = revokedAt;
  }

  public getTokenHash(): string {
    return this.tokenHash;
  }

  public getExpiresAt(): Date {
    return this.expiresAt;
  }

  public getCreatedAt(): Date {
    return this.createdAt;
  }

  public getRevokedAt(): Date | null {
    return this.revokedAt;
  }

  public isExpired(now: Date = new Date()): boolean {
    return now >= this.expiresAt;
  }
  public isRevoked(): boolean {
    return this.revokedAt != null;
  }

  public ensureUsable(now: Date = new Date()): void {
    if (this.isRevoked()) {
      throw new RefreshSessionRevokedError();
    }

    if (this.isExpired(now)) {
      throw new RefreshSessionExpiredError();
    }
  }

  public equals(other: RefreshToken): boolean {
    return (
      this.tokenHash === other.tokenHash &&
      this.expiresAt.getTime() === other.expiresAt.getTime() &&
      this.createdAt.getTime() === other.createdAt.getTime() &&
      this.revokedAt?.getTime() === other.revokedAt?.getTime()
    );
  }
}
