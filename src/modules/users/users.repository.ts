import { Repository } from "typeorm";
import { UserEntity } from "./entities/user.entity";

export class UsersRepository {
  constructor(private readonly repository: Repository<UserEntity>) {}

  async findByUsername(username: string) {
    return this.repository.findOne({
      where: { username },
      select: {
        id: true,
        username: true,
        password: true,
        role: true,
        isActive: true,
      },
    });
  }

  async findById(id: string) {
    return this.repository.findOneBy({ id });
  }
}
