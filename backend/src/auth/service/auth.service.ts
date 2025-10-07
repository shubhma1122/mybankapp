import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Logger,
  Inject,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from '../domain/user.entity';
import { LoginDto, LoginResponseDto } from '../dto/login.dto';

import { UserService } from '../../user/service/user.service';
import { ConfigService } from '@nestjs/config';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(logininfo: LoginDto): Promise<User | null> {
    try {
      const user = await this.userService.findByEmail(logininfo.email);
      if (!user || !user.isActive) {
        return null;
      }

      const match = await bcrypt.compare(logininfo.password, user.password);
      if (!match) {
        return null;
      }
      return user;
    } catch (error) {
      Logger.error(`error while login:${error}`);
      return null;
    }
  }

  async login(logininfo: LoginDto): Promise<LoginResponseDto> {
    try {
      const user = await this.validateUser(logininfo);
      if (!user) return { error: 'Invalid credentials' };
      await this.userService.updateLastLogin(user.id);

      // role management
      let email = this.configService.get<string>('ADMIN_EMAIL') || 'admin@gmail.com';
      let role: string;
      if (email === logininfo.email) {
        role = 'admin';
      } else {
        role = 'user';
      }
      const payload: JwtPayloadDto = { id: user.id, username: user.username, role: role };
      const access_token = this.jwtService.sign(payload);
      if (!access_token || !role) {
        return { error: 'Token or role missing' };
      }
      return { access_token, role };
    } catch (error) {
      Logger.error(error, `error while login`);
      return error;
    }
  }
}
