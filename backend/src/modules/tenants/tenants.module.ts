import { Module } from "@nestjs/common";
import { Tenant } from "./entities/tenant.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TenantSetting } from "./entities/tenant-setting.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Tenant, TenantSetting])],
})
export class TenantsModule {}
