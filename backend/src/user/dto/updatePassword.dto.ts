import { IsNotEmpty, IsString, Validate } from "class-validator";
import { IsStrongPasswordConstraint } from "../validators/is-strong-password.validator";

export class updatePasswordDTO{
    @IsNotEmpty()
    @IsString()
    currentPassword:string;

    @IsNotEmpty()
    @IsString()
    @Validate(IsStrongPasswordConstraint)
    newPassword:string;

    @IsNotEmpty()
    @IsString()
    @Validate(IsStrongPasswordConstraint)
    confirmNewPassword:string;
}
