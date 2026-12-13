import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../users/entities/user.entity.js";
import { Role } from "./entities/role.entity.js";
import { UserRole as RoleUser, UserRole } from "./entities/user-role.entity.js";
import { EntityManager } from "typeorm";
import { SYSTEM_ROLES } from "./system-roles.js";

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(RoleUser)
    private readonly roleUserRepository: Repository<RoleUser>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>
  ) {}

  async assignRoleToUser(userId: string, roleId: string): Promise<void> {
    const user = await this.userRepository.findOne({
      select: { id: true, tenantId: true },
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    const role = await this.roleRepository.findOne({
      select: { id: true, tenantId: true },
      where: { id: roleId },
    });

    if (!role) {
      throw new NotFoundException("Role not found");
    }

    if (role.tenantId !== null && role.tenantId !== user.tenantId) {
      throw new ForbiddenException("Cannot assign a role from another tenant");
    }

    await this.roleUserRepository
      .createQueryBuilder()
      .insert()
      .values({ userId, roleId })
      .orIgnore()
      .execute();
  }

  async assignDefaultAdminRoleToUser(userId: string, manager?: EntityManager): Promise<UserRole> {
    const repository = manager?.getRepository(UserRole) ?? this.roleUserRepository;
    const defaultRole = await this.findRoleByName(SYSTEM_ROLES.ADMIN);
    if (!defaultRole) {
      throw new NotFoundException("Default role not found");
    }
    return repository.save({
      userId,
      roleId: defaultRole.id,
    });
  }

  findRoleByName(roleName: string): Promise<Role | null> {
    return this.roleRepository.findOne({
      select: { id: true, name: true, tenantId: true },
      where: { name: roleName },
    });
  }
}
