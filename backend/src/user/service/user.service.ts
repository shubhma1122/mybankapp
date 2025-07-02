// src/user/service/user.service.ts
import { Inject, Injectable } from '@nestjs/common';
import { UserRepository } from '../infra/user.repository';
import { RegisterDto } from '../dto/register.dto';
import * as bcrypt from 'bcrypt';
import { UserRepositoryInterface } from '../domain/user.repository.interface';
import { User } from '../domain/user.entity';
import { updatePasswordDTO } from '../dto/updatePassword.dto';
import { fail, incorrect_password, internal_server_error, success } from '../user.constants';

@Injectable()
export class UserService {
  constructor(
    @Inject('userRepositoryInterface')
    private readonly userRepository: UserRepositoryInterface,
  ) {}

  //write nessesary functio

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  async register(registerInfo: RegisterDto): Promise<{ success: boolean; message?: string }> {
    // 1. Check uniqueness
    const exists = await this.userRepository.findByUsernameOrEmail(
      registerInfo.username,
      registerInfo.email,
    );
    if (exists) {
      return { success: false, message: 'Username or email already exists' };
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(registerInfo.password, 10);

    // 3. Insert the new user
    await this.userRepository.createUser({
      username: registerInfo.username,
      email: registerInfo.email,
      password: hashedPassword,
    });

    return { success: true, message: 'user register successfull' };
  }

  async findByUsernameOrEmail(username: string, email: string): Promise<User | null> {
    return this.userRepository.findByUsernameOrEmail(username, email);
  }

  async updateLastLogin(id: number): Promise<void> {
    await this.userRepository.updateLastLogin(id);
    return;
  }

  async updatePassword(updatePasswordInfo: updatePasswordDTO, userId: number): Promise<string> {
    const user: User | null = await this.userRepository.findById(userId);
    if (user === null) {
      return internal_server_error;
    }

    const isPasswordMatching = await bcrypt.compare(
      updatePasswordInfo.currentPassword,
      user.password,
    );

    if (!isPasswordMatching) {
      return incorrect_password;
    }

    const saltRounds = 10;
    const newHashedPassword = await bcrypt.hash(updatePasswordInfo.newPassword, saltRounds);

    const pwdUpdateResponse:string  = await this.userRepository.updatePasswordById(
      newHashedPassword,
      userId,
    );

    if (pwdUpdateResponse === success) {
      return success;
    } else {
      return internal_server_error;
    }
  }
}
