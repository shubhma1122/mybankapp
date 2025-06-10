// src/auth/dto/login.dto.ts
import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;
}

export interface LoginResponseDto {
  access_token?: string;
  role?: string;
  error?: string;
}

export interface LoginSuccessResponseDto {
  message: string;
  role: string;
}
