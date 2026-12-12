import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { DataSource, In, IsNull } from "typeorm";

import { AppModule } from "../../app.module.js";

import { Role } from "../../modules/roles/entities/role.entity.js";
import { Permission } from "../../modules/permissions/entities/permission.entity.js";
import { RolePermission } from "../../modules/roles/entities/role-permission.entity.js";

import { PERMISSIONS } from "./permissions.seed.js";
import { SYSTEM_ROLES } from "./roles.seed.js";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const dataSource = app.get(DataSource);

    await dataSource.transaction(async (manager) => {
      const permissionRepository = manager.getRepository(Permission);

      await permissionRepository
        .createQueryBuilder()
        .insert()
        .values(PERMISSIONS.map((name) => ({ name })))
        .orIgnore()
        .execute();

      const permissions = await permissionRepository.findBy({
        name: In(PERMISSIONS),
      });

      if (permissions.length !== new Set(PERMISSIONS).size) {
        throw new Error("Failed to load all seeded permissions");
      }

      const roleRepository = manager.getRepository(Role);
      let adminRole = await roleRepository.findOneBy({
        name: SYSTEM_ROLES.ADMIN,
        tenantId: IsNull(),
      });

      if (!adminRole) {
        adminRole = await roleRepository.save(
          roleRepository.create({
            name: SYSTEM_ROLES.ADMIN,
            tenantId: null,
            isSystemRole: true,
          })
        );
      } else if (!adminRole.isSystemRole) {
        adminRole.isSystemRole = true;
        await roleRepository.save(adminRole);
      }

      await manager
        .getRepository(RolePermission)
        .createQueryBuilder()
        .insert()
        .values(
          permissions.map((permission) => ({
            roleId: adminRole.id,
            permissionId: permission.id,
          }))
        )
        .orIgnore()
        .execute();
    });

    console.log("Seed completed: permissions and admin role are ready.");
  } finally {
    await app.close();
  }
}

bootstrap().catch((error: unknown) => {
  console.error("Seed failed:", error);
  process.exitCode = 1;
});
