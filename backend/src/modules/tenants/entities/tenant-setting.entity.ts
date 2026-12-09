import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { Relation } from "typeorm";
import { Tenant } from "./tenant.entity.js";

@Entity("tenant_settings")
export class TenantSetting {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid", { unique: true })
  tenantId: string;

  // Each tenant has at most one settings row; deleting a tenant removes its settings.
  @OneToOne(() => Tenant, (tenant) => tenant.settings, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant: Relation<Tenant>;

  @Column({ type: "text", nullable: true })
  logoUrl: string | null;

  @Column({ type: "text", nullable: true })
  faviconUrl: string | null;

  @Column({ type: "varchar", length: 7, nullable: true })
  primaryColor: string | null;

  @Column({ type: "varchar", length: 10, default: "en" })
  locale: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;
}
