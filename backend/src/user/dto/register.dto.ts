// src/auth/dto/register.dto.ts
import { IsNotEmpty, IsEmail, MinLength, Validate } from 'class-validator';
import { Transform } from 'class-transformer';
import { IsStrongPasswordConstraint } from '../validators/is-strong-password.validator';

export class RegisterDto {
  @IsNotEmpty()
  username: string;

  @IsEmail()
  @Transform(({ value }) => value.toLowerCase())
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  @Validate(IsStrongPasswordConstraint)
  password: string;
}
