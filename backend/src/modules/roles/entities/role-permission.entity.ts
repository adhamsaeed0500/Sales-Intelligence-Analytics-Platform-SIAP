import { Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Permission } from "../../permissions/entities/permission.entity.js";
import { Role } from "./role.entity.js";

@Entity("role_permissions")
@Index("IDX_role_permissions_permission_id", ["permissionId"])
export class RolePermission {
  @PrimaryColumn("uuid")
  roleId: string;

  @ManyToOne(() => Role, (role) => role.rolePermissions, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "roleId" })
  role: Relation<Role>;

  @PrimaryColumn("uuid")
  permissionId: string;

  @ManyToOne(() => Permission, (permission) => permission.rolePermissions, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "permissionId" })
  permission: Relation<Permission>;
}
