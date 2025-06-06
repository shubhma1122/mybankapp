import {
  Controller,
  Post,
  Body,
  UnauthorizedException,
  HttpCode,
  HttpStatus,
  Res,
  Logger,
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginDto } from '../dto/login.dto';
import { FastifyReply } from 'fastify';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() logininfo: LoginDto, @Res() res: FastifyReply) {
    console.log('inside login');
    try {
      const result = await this.authService.login(logininfo);
      if ('error' in result) {
        throw new UnauthorizedException(result.error);
      }
      if (result.access_token && result.role) {
        res.setCookie('access_token', result.access_token, {
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
          maxAge: 3600 * 1000,
          path: '/',
        });

        res.setCookie('role', result.role, {
          httpOnly: false,
          secure: false,
          sameSite: 'lax',
          maxAge: 3600 * 1000,
          path: '/',
        });

        res.send({ message: 'login done' });
        return;
      }
    } catch (error) {
      // Logger.error(error, `error while login`);
      res.send(error);
    }
  }
  @Post('logout')
  async logout(@Res() res: FastifyReply) {
    // Clear the cookie on logout
    res.clearCookie('access_token', {
      httpOnly: true,
      // secure: process.env.NODE_ENV === 'production',
      secure: false,
      sameSite: 'lax',
      path: '/',
    }); // FastifyReply#clearCookie :contentReference[oaicite:3]{index=3}

    // clear role
    res.clearCookie('role', {
      httpOnly: false,
      secure: false,
      sameSite: 'lax',
      path: '/',
    });

    return res.status(HttpStatus.OK).send({ message: 'Logged out' });
  }
}
