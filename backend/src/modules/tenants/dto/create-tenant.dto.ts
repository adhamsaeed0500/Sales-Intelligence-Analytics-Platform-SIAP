import { IsString, MinLength, MaxLength, IsNotEmpty } from "class-validator";

export class CreateTenantDto {
  @IsString()
  @IsNotEmpty({ message: "Tenant name is required" })
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsString()
  @IsNotEmpty({ message: "Tenant slug is required" })
  @MinLength(2)
  @MaxLength(100)
  slug: string;
}
