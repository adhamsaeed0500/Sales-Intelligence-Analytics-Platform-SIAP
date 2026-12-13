import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { Relation } from "typeorm";
import { Role } from "../../roles/entities/role.entity.js";
import { User } from "../../users/entities/user.entity.js";
import { TenantSetting } from "./tenant-setting.entity.js";

export enum TenantStatus {
  Active = "active",
  Inactive = "inactive",
}

@Entity("tenants")
@Index("UQ_tenants_slug", ["slug"], { unique: true })
export class Tenant {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("varchar")
  name: string;

  @Column("varchar")
  slug: string;

  @Column({
    type: "enum",
    enum: TenantStatus,
    enumName: "tenants_status_enum",
    default: TenantStatus.Active,
  })
  status: TenantStatus;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;

  @OneToMany(() => User, (user) => user.tenant)
  users: Relation<User[]>;

  @OneToMany(() => Role, (role) => role.tenant)
  roles: Relation<Role[]>;

  @OneToOne(() => TenantSetting, (settings) => settings.tenant)
  settings: Relation<TenantSetting | null>;
}
