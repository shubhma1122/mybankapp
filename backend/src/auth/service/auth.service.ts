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
import { LoginDto } from '../dto/login.dto';

import { UserService } from '../../user/service/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
  ) {}

  async validateUser(logininfo: LoginDto): Promise<User | null> {
    try {
      console.log('inside validate user', logininfo);
      console.log(typeof logininfo.password);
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

  async login(
    logininfo: LoginDto,
  ): Promise<{ access_token: string } | { error: string }> {
    console.log('inside login');
    try {
      const user = await this.validateUser(logininfo);
      if (!user) return { error: 'Invalid credentials' };
      console.log('logininfo', logininfo);
      await this.userService.updateLastLogin(user.id);
      const payload = { username: user.username };
      return { access_token: this.jwtService.sign(payload) };
    } catch (error) {
      Logger.error(error, `error while login`);
      return error;
    }
  }
}
