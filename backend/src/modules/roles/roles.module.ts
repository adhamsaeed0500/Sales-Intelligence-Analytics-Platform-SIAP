import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Role } from "./entities/role.entity.js";
import { UserRole } from "./entities/user-role.entity.js";
import { RolePermission } from "./entities/role-permission.entity.js";
import { User } from "../users/entities/user.entity.js";
import { RoleService } from "./role.service.js";

@Module({
  imports: [TypeOrmModule.forFeature([Role, UserRole, RolePermission, User])],
  providers: [RoleService],
  exports: [RoleService],
})
export class RolesModule {}
