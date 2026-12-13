import * as bcrypt from "bcrypt";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Response } from "express";
import { User } from "../users/entities/user.entity.js";
import { RefreshSession } from "./entities/refresh-session.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(RefreshSession) private readonly refreshSession: Repository<RefreshSession>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  private async generateTokens(user: User) {
    const payload = { sub: user.id, email: user.email, tenantId: user.tenantId };

    const accessToken = this.jwtService.signAsync({
      payload,
      secret: this.configService.get("JWT_ACCESS_SECRET"),
      expiresIn: this.configService.get("JWT_ACCESS_EXPIRES_IN"),
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get("JWT_REFRESH_SECRET"),
      expiresIn: this.configService.get("JWT_REFRESH_EXPIRES_IN"),
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  private async saveRefreshToken(userId: string, refreshToken: string) {
    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    const refreshSessionEntity = this.refreshSession.create({
      userId: userId,
      tokenHash: refreshTokenHash,
      revokedAt: null,
    });
    await this.refreshSession.save(refreshSessionEntity);
  }

  private setRefreshTokenCookie(res: Response, refreshToken: string) {
    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }
}
