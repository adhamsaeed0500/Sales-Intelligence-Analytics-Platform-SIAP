import { Module } from "@nestjs/common";
import { EmailModule } from "../../email/email.module.js";
import { RolesModule } from "../../roles/roles.module.js";
import { TenantsModule } from "../../tenants/tenants.module.js";
import { UsersModule } from "../../users/users.module.js";
import { RegisterController } from "./register.controller.js";

@Module({
  imports: [TenantsModule, UsersModule, RolesModule, EmailModule],
  controllers: [RegisterController],
})
export class RegisterModule {}
