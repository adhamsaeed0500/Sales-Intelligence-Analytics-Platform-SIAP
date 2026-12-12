import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from "typeorm";
import type { Relation } from "typeorm";
import { Tenant } from "../../tenants/entities/tenant.entity.js";
import { UserRole } from "../../roles/entities/user-role.entity.js";

@Entity("users")
@Unique("UQ_users_tenant_email", ["tenantId", "email"])
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenantId: string;

  @ManyToOne(() => Tenant, (tenant) => tenant.users, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant: Relation<Tenant>;

  @Column("varchar")
  firstName: string;

  @Column("varchar")
  lastName: string;

  @Column("varchar", { nullable: false })
  email: string;

  @Column("varchar")
  passwordHash: string;

  @Column("boolean", { default: false, nullable: false })
  isEmailVerified: boolean;

  @Column("varchar")
  emailVerificationToken: string;

  @Column({ type: "timestamptz" })
  emailVerificationTokenExpiresAt: Date;

  @Column("boolean", { default: false })
  isActive: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;

  @OneToMany(() => UserRole, (userRole) => userRole.user)
  userRoles: Relation<UserRole[]>;
}
