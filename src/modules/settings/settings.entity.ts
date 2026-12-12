import { Column, Entity } from "typeorm";
import { AppBaseEntity } from "../../common/entities/base.entity";

@Entity("settings")
export class SettingsEntity extends AppBaseEntity {
  @Column({ type: "varchar", length: 100 })
  cafeName!: string;
}
