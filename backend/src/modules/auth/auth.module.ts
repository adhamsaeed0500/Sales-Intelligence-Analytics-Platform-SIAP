import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PasswordResetToken } from "./entities/password-reset-token.entity.js";
import { RefreshSession } from "./entities/refresh-session.entity.js";
import { RegisterModule } from "./register/register.module.js";

@Module({
  imports: [
    TypeOrmModule.forFeature([PasswordResetToken, RefreshSession]),
    RegisterModule,
  ],
})
export class AuthModule {}
