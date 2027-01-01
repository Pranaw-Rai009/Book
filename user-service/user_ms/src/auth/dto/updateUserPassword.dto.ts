import { IsNotEmpty, IsString, isString } from "class-validator";

export class UpdateUserPasswordDto {
    @IsNotEmpty()
    @IsString()
    newPasswordOne: string;

    @IsNotEmpty()
    @IsString()
    newPasswordTwo: string;

    @IsNotEmpty()
    @IsString()
    currentPassword: string;
}