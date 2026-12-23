import { Column, Entity } from "typeorm";
import { UserRole } from "../../../common/constants/user-role.const";
import { AppBaseEntity } from "../../../common/entities/base.entity";

@Entity("users")
export class UserEntity extends AppBaseEntity {
  @Column({ type: "varchar", length: 50, unique: true })
  username!: string;

  @Column({ type: "varchar", length: 255, select: false })
  password!: string;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;

  @Column({
    type: "varchar",
    length: 30,
    enum: UserRole,
    default: UserRole.ADMIN,
  })
  role!: UserRole;
}
