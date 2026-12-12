import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {
  @ApiProperty({
    description: "User first name",
    example: "John",
  })
  @IsString()
  @IsNotEmpty({ message: "User name is required" })
  @MinLength(2)
  @MaxLength(100)
  firstName: string;

  @ApiProperty({
    description: "User last name",
    example: "Doe",
  })
  @IsString()
  @IsNotEmpty({ message: "User last name is required" })
  @MinLength(2)
  @MaxLength(100)
  lastName: string;

  @ApiProperty({
    description: "User email address",
    example: "john.doe@example.com",
  })
  @IsEmail({}, { message: "User email must be a valid email address" })
  @IsNotEmpty({ message: "User email is required" })
  @MinLength(5)
  @MaxLength(100)
  email: string;

  @ApiProperty({
    description: "User password",
    example: "secure-password",
    minLength: 8,
  })
  @IsString()
  @IsNotEmpty({ message: "User password is required" })
  @MinLength(8)
  @MaxLength(100)
  password: string;
}
