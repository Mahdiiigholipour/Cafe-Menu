import { NotFoundError } from "../../common/errors";
import { UserEntity } from "./entities/user.entity";
import { UsersResponse } from "./types/users-response.interface";
import { UsersMessages } from "./users.messages";
import { UsersRepository } from "./users.repository";

export class UsersService {
  constructor(private readonly usersRepo: UsersRepository) {}

  public async findByUsername(username: string): Promise<UserEntity | null> {
    return this.usersRepo.findByUsername(username);
  }

  public async findById(id: string): Promise<UserEntity | null> {
    return this.usersRepo.findById(id);
  }

  public async getById(id: string) {
    const user = await this.getEntityOrThrow(id);
    return this.toResponse(user);
  }

  private toResponse(user: Omit<UserEntity, "password">): UsersResponse {
    return {
      id: user.id,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
    };
  }

  private async getEntityOrThrow(id: string) {
    const entity = await this.usersRepo.findById(id);
    if (!entity) throw new NotFoundError(UsersMessages.USER_NOT_FOUND);

    return entity;
  }
}
