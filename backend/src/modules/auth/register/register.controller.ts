import { EmailService } from "./../../email/email.service.js";
import { RoleService } from "./../../roles/role.service.js";
import { TenantService } from "./../../tenants/tenant.service.js";
import { UserService } from "../../users/users.service.js";
import { emailverificationToken } from "../utils/verification-token.util.js";
import { Body, Controller, Post } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { RegisterDto } from "./dto/regitser.dto.js";
import { DataSource } from "typeorm";

@Controller("auth/register")
@ApiTags("Authentication")
export class RegisterController {
  constructor(
    private readonly tenantService: TenantService,
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly emailService: EmailService,
    private readonly dataSource: DataSource
  ) {}

  @Post()
  @ApiOperation({
    summary: "Register a new tenant and its administrator",
    description:
      "Creates a tenant and its first user, assigns the administrator role, and sends an email verification link.",
  })
  @ApiResponse({
    status: 201,
    description: "Registration completed. Check email to verify the account.",
    schema: {
      example: {
        message: "Registration Successful. Please check your email to verify your account",
      },
    },
  })
  @ApiResponse({ status: 400, description: "The request data is invalid." })
  @ApiResponse({
    status: 409,
    description: "The tenant slug or user email is already in use.",
  })
  async register(@Body() registerDto: RegisterDto) {
    return this.dataSource.transaction(async (manager) => {
      const tenant = await this.tenantService.createTenant(
        {
          name: registerDto.companyName,
          slug: registerDto.slug,
        },
        manager
      );

      const emailverficariontoken = await emailverificationToken();

      const user = await this.userService.createUser(
        {
          firstName: registerDto.firstName,
          lastName: registerDto.lastName,
          email: registerDto.email,
          password: registerDto.password,
        },
        tenant.id,
        emailverficariontoken,
        manager
      );

      await this.roleService.assignDefaultAdminRoleToUser(user.id, manager);
      await this.emailService.sendVerificationEmail(registerDto.email, emailverficariontoken);

      return {
        message: "Registration Successful. Please check your email to verify your account",
      };
    });
  }
}
