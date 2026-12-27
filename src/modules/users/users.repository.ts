import { Repository } from "typeorm";
import { UserEntity } from "./entities/user.entity";

export class UsersRepository {
  constructor(private readonly repository: Repository<UserEntity>) {}

  async create(data: Partial<UserEntity>): Promise<UserEntity> {
    const user = this.repository.create(data);
    return this.repository.save(user);
  }

  async findAll(): Promise<UserEntity[] | []> {
    return this.repository.find({ order: { createdAt: "DESC" } });
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.repository.findOneBy({ id });
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    return this.repository.findOne({
      where: { username },
      select: {
        id: true,
        username: true,
        password: true,
        isActive: true,
        role: true,
      },
    });
  }

  async update(user: UserEntity): Promise<UserEntity> {
    return this.repository.save(user);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
