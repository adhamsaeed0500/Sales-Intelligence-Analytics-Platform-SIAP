import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { Relation } from "typeorm";
import { Tenant } from "../../tenants/entities/tenant.entity.js";
import { RolePermission } from "./role-permission.entity.js";
import { UserRole } from "./user-role.entity.js";

@Entity("roles")
@Index("IDX_roles_tenant_id", ["tenantId"])
export class Role {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // A null tenantId marks a global role; tenant-owned roles reference their owner.
  @Column("uuid", { nullable: true })
  tenantId: string | null;

  @ManyToOne(() => Tenant, (tenant) => tenant.roles, {
    nullable: true,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "tenantId" })
  tenant: Relation<Tenant | null>;

  @Column("varchar")
  name: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column("boolean", { default: false })
  isSystemRole: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;

  @OneToMany(() => UserRole, (userRole) => userRole.role)
  userRoles: Relation<UserRole[]>;

  @OneToMany(() => RolePermission, (rolePermission) => rolePermission.role)
  rolePermissions: Relation<RolePermission[]>;
}
