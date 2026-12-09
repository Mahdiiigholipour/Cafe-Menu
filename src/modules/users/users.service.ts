import { ConflictError, NotFoundError } from "../../common/errors";
import { hashPassword } from "../../common/utils/password.util";
import { UserEntity } from "./entities/user.entity";
import {
  CreateUserInput,
  UpdateUserInput,
  UsersResponse,
} from "./types/users-response.interface";
import { UsersMessages } from "./users.messages";
import { UsersRepository } from "./users.repository";

export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  public async create(data: CreateUserInput): Promise<UsersResponse> {
    const existingUser = await this.usersRepository.findByUsername(
      data.username,
    );
    if (existingUser)
      throw new ConflictError(UsersMessages.USERNAME_ALREADY_EXISTS);

    const hashedPassword = await hashPassword(data.password);

    const user = await this.usersRepository.create({
      username: data.username,
      password: hashedPassword,
      isActive: data.isActive ?? true,
    });

    return this.toResponse(user);
  }

  public async findAll(): Promise<UsersResponse[]> {
    const users = await this.usersRepository.findAll();
    return users.map((user) => this.toResponse(user));
  }

  public async update(
    id: string,
    data: UpdateUserInput,
  ): Promise<UsersResponse> {
    const user = await this.getEntityOrThrow(id);

    if (data.username && data.username !== user.username) {
      const existingUser = await this.usersRepository.findByUsername(
        data.username,
      );
      if (existingUser)
        throw new ConflictError(UsersMessages.USERNAME_ALREADY_EXISTS);

      user.username = data.username;
    }

    if (data.password) user.password = await hashPassword(data.password);

    if (data.isActive !== undefined) user.isActive = data.isActive;

    const updatedUser = await this.usersRepository.update(user);
    return this.toResponse(updatedUser);
  }

  public async delete(id: string): Promise<void> {
    await this.getEntityOrThrow(id);

    await this.usersRepository.delete(id);
  }

  public async findByUsername(username: string): Promise<UserEntity | null> {
    return this.usersRepository.findByUsername(username);
  }

  public async findById(id: string): Promise<UserEntity | null> {
    return this.usersRepository.findById(id);
  }

  public async getById(id: string) {
    const user = await this.getEntityOrThrow(id);
    return this.toResponse(user);
  }

  private toResponse(user: Omit<UserEntity, "password">): UsersResponse {
    return {
      id: user.id,
      username: user.username,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  private async getEntityOrThrow(id: string) {
    const entity = await this.usersRepository.findById(id);
    if (!entity) throw new NotFoundError(UsersMessages.USER_NOT_FOUND);

    return entity;
  }
}
