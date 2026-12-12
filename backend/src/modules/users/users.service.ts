import { ConflictException, Injectable } from "@nestjs/common";
import bcrypt from "bcrypt";
import { User } from "./entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { EntityManager, Repository } from "typeorm";
import { ConfigService } from "@nestjs/config";
import { emailverificationTokenExpires } from "../auth/utils/verification-token.util.js";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService
  ) {}

  async createUser(
    userData: CreateUserDto,
    tenantId: string,
    emailVerficationToken: string,
    manager?: EntityManager
  ): Promise<User> {
    const repository = manager?.getRepository(User) ?? this.userRepository;
    const email = userData.email.trim();
    const existingUser = await repository.findOneBy({ tenantId, email });

    if (existingUser) {
      throw new ConflictException("User email already exists in this tenant");
    }

    const emailVerificationTokenExpiresAt = emailverificationTokenExpires(
      this.configService.getOrThrow<number>("EMAIL_VERIFICATION_TOKEN_TTL_MS")
    );

    const user = repository.create({
      tenantId,
      firstName: userData.firstName.trim(),
      lastName: userData.lastName.trim(),
      email,
      passwordHash: await bcrypt.hash(
        userData.password,
        this.configService.getOrThrow<number>("PASSWORD_HASH_ROUNDS")
      ),
      emailVerificationToken: emailVerficationToken,
      emailVerificationTokenExpiresAt: emailVerificationTokenExpiresAt,
    });

    return await repository.save(user);
  }
}
