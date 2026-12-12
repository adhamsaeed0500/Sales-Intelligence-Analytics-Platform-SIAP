import { ConflictException, Injectable } from "@nestjs/common";
import bcrypt from "bcrypt";
import { randomBytes } from "node:crypto";
import { User } from "./entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { EntityManager, Repository } from "typeorm";

const PASSWORD_HASH_ROUNDS = 12;
const EMAIL_VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  async createUser(
    userData: CreateUserDto,
    tenantId: string,
    manager?: EntityManager
  ): Promise<User> {
    const repository = manager?.getRepository(User) ?? this.userRepository;
    const email = userData.email.trim();
    const existingUser = await repository.findOneBy({ tenantId, email });

    if (existingUser) {
      throw new ConflictException("User email already exists in this tenant");
    }

    const user = repository.create({
      tenantId,
      firstName: userData.firstName.trim(),
      lastName: userData.lastName.trim(),
      email,
      passwordHash: await bcrypt.hash(userData.password, PASSWORD_HASH_ROUNDS),
      emailVerificationToken: randomBytes(32).toString("hex"),
      emailVerificationTokenExpiresAt: new Date(Date.now() + EMAIL_VERIFICATION_TOKEN_TTL_MS),
    });

    return await repository.save(user);
  }
}
