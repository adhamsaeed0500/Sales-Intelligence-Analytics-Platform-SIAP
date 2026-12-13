import { Module } from "@nestjs/common";
import { Tenant } from "./entities/tenant.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TenantSetting } from "./entities/tenant-setting.entity.js";
import { TenantService } from "./tenant.service.js";

@Module({
  imports: [TypeOrmModule.forFeature([Tenant, TenantSetting])],
  providers: [TenantService],
  exports: [TenantService],
})
export class TenantsModule {}
