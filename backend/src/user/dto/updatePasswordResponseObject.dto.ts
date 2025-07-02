import { IsNotEmpty, IsString } from "class-validator";

export class updatePasswordResponseObjectDTO
{
    @IsNotEmpty()
    @IsString()
    message:string;
}