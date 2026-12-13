import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module.js";
import { TenantsModule } from "./modules/tenants/tenants.module.js";
import { PermissionsModule } from "./modules/permissions/permissions.module.js";
import { RolesModule } from "./modules/roles/roles.module.js";
import { UsersModule } from "./modules/users/users.module.js";
import { AuthModule } from "./modules/auth/auth.module.js";
import { EmailModule } from "./modules/email/email.module.js";
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    RolesModule,
    TenantsModule,
    PermissionsModule,
    EmailModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
