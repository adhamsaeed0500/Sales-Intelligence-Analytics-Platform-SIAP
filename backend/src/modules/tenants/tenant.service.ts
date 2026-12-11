import {
  BadRequestException,
  ConflictException,
  Injectable,
} from "@nestjs/common";
import { QueryFailedError, Repository } from "typeorm";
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

    try {
      const tenant = this.tenantRepository.create({ ...tenantData, slug });

      return await this.tenantRepository.save(tenant);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === "23505"
      ) {
        throw new ConflictException("Tenant slug already exists");
      }
      throw error;
    }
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
