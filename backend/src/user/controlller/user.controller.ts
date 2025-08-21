// src/user/controller/user.controller.ts
import {
  Controller,
  Patch,
  Body,
  HttpStatus,
  UnauthorizedException,
  InternalServerErrorException,
  UseGuards,
  Post,
  ExecutionContext,
  Request,
} from '@nestjs/common';
import { UserService } from '../service/user.service';
import { RegisterDto } from '../dto/register.dto';
import { updatePasswordDTO } from '../dto/updatePassword.dto';
import { updatePasswordResponseObjectDTO } from '../dto/updatePasswordResponseObject.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

import { incorrect_password, internal_server_error, success } from '../user.constants';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(@Body() registerInfo: RegisterDto): Promise<responseObjectDTO> {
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
  @UseGuards(JwtAuthGuard)
  @Patch('password')
  async updatePassword(
    @Body() updatePasswordInfo: updatePasswordDTO,
    @Request() req: Request,
  ): Promise<updatePasswordResponseObjectDTO> {
    let { id: userId } = req['user'];

    if (
      updatePasswordInfo.newPassword.trim() === '' ||
      updatePasswordInfo.confirmNewPassword.trim() === '' ||
      updatePasswordInfo.newPassword.trim() !== updatePasswordInfo.confirmNewPassword.trim()
    ) {
      throw new UnauthorizedException(
        'new password and confirmNewPassword are different or invalid',
      );
    }

    const result: string = await this.userService.updatePassword(updatePasswordInfo, userId);

    if (result === incorrect_password) {
      throw new UnauthorizedException('The current password you entered is incorrect.');
    } else if (result === internal_server_error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred while updating the password.',
      );
    } else {
      return { message: 'Your password has been updated successfully' };
    }
  }
}

export interface responseObjectDTO {
  statusCode: number;
  message?: string;
}
