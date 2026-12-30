import { Column, Entity } from "typeorm";
import { AppBaseEntity } from "../../../common/entities/base.entity";

@Entity("cafe_settings")
export class CafeSettingsEntity extends AppBaseEntity {
  @Column({ type: "varchar", length: 100 })
  name!: string;

  @Column({ type: "varchar", length: 100 })
  englishName!: string;

  @Column({ type: "varchar", length: 500 })
  address!: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  phone!: string | null;

  @Column({ type: "varchar", length: 250, nullable: true })
  slogan!: string | null;

  @Column({ type: "varchar", length: 150, nullable: true })
  instagramLink!: string | null;

  @Column({ type: "varchar", length: 5 })
  openingTime!: string;

  @Column({ type: "varchar", length: 5 })
  closingTime!: string;

  @Column({ type: "varchar", length: 100, nullable: true })
  logo!: string | null;
}
