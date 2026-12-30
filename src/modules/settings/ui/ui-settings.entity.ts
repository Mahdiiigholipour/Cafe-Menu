import { Column, Entity } from "typeorm";
import { AppBaseEntity } from "../../../common/entities/base.entity";

@Entity("ui_settings")
export class UiSettingsEntity extends AppBaseEntity {
  @Column({ type: "boolean", default: true })
  galleryEnabled!: boolean;

  @Column({ type: "boolean", default: true })
  aboutEnabled!: boolean;

  @Column({ type: "boolean", default: true })
  faqEnabled!: boolean;

  @Column({ type: "boolean", default: true })
  reservationEnabled!: boolean;
}
