import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength, MaxLength, IsNotEmpty } from "class-validator";

export class CreateTenantDto {
  @ApiProperty({
    description: "Tenant name",
    example: "Acme Inc.",
  })
  @IsString()
  @IsNotEmpty({ message: "Tenant name is required" })
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiProperty({
    description: "Tenant slug",
    example: "acme-inc",
  })
  @IsString()
  @IsNotEmpty({ message: "Tenant slug is required" })
  @MinLength(2)
  @MaxLength(100)
  slug: string;
}
