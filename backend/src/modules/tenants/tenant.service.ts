import { BadRequestException, Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Tenant } from "./entities/tenant.entity.js";
import { CreateTenantDto } from "./dto/create-tenant.dto.js";

@Injectable()
export class TenantService {
  constructor(
    @InjectRepository(Tenant)
    private readonly tenantRepository: Repository<Tenant>
  ) {}

  async createTenant(tenantData: CreateTenantDto): Promise<Tenant> {
    const slug = this.normalizeSlug(tenantData.slug);
    const tenant = this.tenantRepository.create({ ...tenantData, slug });

    return this.tenantRepository.save(tenant);
  }

  private normalizeSlug(value: string): string {
    const slug = value.trim().toLowerCase();

    if (
      slug.length < 2 ||
      slug.length > 100 ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    ) {
      throw new BadRequestException(
        "Tenant slug must be 2-100 lowercase letters or numbers separated by single hyphens"
      );
    }

    return slug;
  }
}
