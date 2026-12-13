import { Entity, Index, JoinColumn, ManyToOne, PrimaryColumn, Unique } from "typeorm";
import type { Relation } from "typeorm";
import { Role } from "./role.entity.js";
import { User } from "../../users/entities/user.entity.js";

// An explicit , Uniquejunction entity gives the user-role association a composite primary key.
@Entity("user_roles")
@Index("IDX_user_roles_role_id", ["roleId"])
@Unique("UQ_user_role", ["userId", "roleId"])
export class UserRole {
  @PrimaryColumn("uuid")
  userId: string;

  @ManyToOne(() => User, (user) => user.userRoles, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: Relation<User>;

  @PrimaryColumn("uuid")
  roleId: string;

  @ManyToOne(() => Role, (role) => role.userRoles, { onDelete: "CASCADE" })
  @JoinColumn({ name: "roleId" })
  role: Relation<Role>;
}
