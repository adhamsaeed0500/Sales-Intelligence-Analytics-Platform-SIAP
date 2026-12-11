import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: "First name is required" })
  @MinLength(2)
  @MaxLength(100)
  firstName: string;

  @IsString()
  @IsNotEmpty({ message: "Last name is required" })
  @MinLength(2)
  @MaxLength(100)
  lastName: string;

  @IsEmail()
  @IsNotEmpty({ message: "Email is required" })
  @MinLength(2)
  @MaxLength(100)
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @IsNotEmpty({ message: "Company name is required" })
  @MinLength(2)
  @MaxLength(100)
  companyName: string;

  @IsString()
  @IsNotEmpty({ message: "Slug is required" })
  @MinLength(2)
  @MaxLength(100)
  slug: string;
}
