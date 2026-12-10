import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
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
@Index("UQ_users_tenant_email", ["tenantId", "email"], { unique: true })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenantId: string;

  @ManyToOne(() => Tenant, (tenant) => tenant.users, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant: Relation<Tenant>;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: false })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ default: false, nullable: false })
  isEmailVerified: boolean;

  @Column()
  emailVerificationToken: Text;

  @Column({ type: "timestamptz" })
  emailVerificationTokenExpiresAt: Date;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;

  @OneToMany(() => UserRole, (userRole) => userRole.user)
  userRoles: Relation<UserRole[]>;
}
