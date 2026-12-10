import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PasswordResetToken } from "./entities/password-reset-token.entity.js";
import { RefreshSession } from "./entities/refresh-session.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([PasswordResetToken, RefreshSession])],
})
export class AuthModule {}
