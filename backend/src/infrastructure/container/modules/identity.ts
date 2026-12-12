import { container } from "tsyringe";
import { IdentityTokens } from "../../../modules/identity/infrastructure/tokens/identity.token.js";
import { RefreshSessionRepository, UserRepository } from "../../../modules/identity/infrastructure/persistence/prisma/index.js";

export const registerIdentity = (): void => {
  container.register(IdentityTokens.UserRepository, {
    useClass: UserRepository
  })
  container.register(IdentityTokens.RefreshSessionRepository, {
    useClass: RefreshSessionRepository
  })
};
