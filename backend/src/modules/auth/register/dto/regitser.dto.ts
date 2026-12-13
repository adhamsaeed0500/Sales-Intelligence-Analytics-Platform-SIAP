import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class RegisterDto {
  @ApiProperty({
    description: "Administrator's first name",
    example: "John",
  })
  @IsString()
  @IsNotEmpty({ message: "First name is required" })
  @MinLength(2)
  @MaxLength(100)
  firstName: string;

  @ApiProperty({
    description: "Administrator's last name",
    example: "Doe",
  })
  @IsString()
  @IsNotEmpty({ message: "Last name is required" })
  @MinLength(2)
  @MaxLength(100)
  lastName: string;

  @ApiProperty({
    description: "Administrator's email address",
    example: "john.doe@acme.example",
  })
  @IsEmail()
  @IsNotEmpty({ message: "Email is required" })
  @MinLength(2)
  @MaxLength(100)
  email: string;

  @ApiProperty({
    description: "Administrator's password",
    example: "ChangeMe123!",
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: "Company name",
    example: "Acme Inc.",
  })
  @IsString()
  @IsNotEmpty({ message: "Company name is required" })
  @MinLength(2)
  @MaxLength(100)
  companyName: string;

  @ApiProperty({
    description: "URL-friendly unique company identifier",
    example: "acme-inc",
  })
  @IsString()
  @IsNotEmpty({ message: "Slug is required" })
  @MinLength(2)
  @MaxLength(100)
  slug: string;
}
