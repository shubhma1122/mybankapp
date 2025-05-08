// src/user/controller/user.controller.ts
import { Controller, Post, Body, HttpStatus } from '@nestjs/common';
import { UserService } from '../service/user.service';
import { RegisterDto } from '../dto/register.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(
    @Body() registerInfo: RegisterDto,
  ): Promise<responseObjectDTO> {
    const result = await this.userService.register(registerInfo);

    if (!result.success) {
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        message: result.message!,
      };
    }

    return {
      statusCode: HttpStatus.CREATED,
      message: 'User registered successfully',
    };
  }
}

export interface responseObjectDTO {
  statusCode: number;
  message?: string;
}
