import {IsEmail, IsString, IsNumber, IsOptional, IsNotEmpty, IsDate, MinLength, MaxLength, IsEnum, IsPhoneNumber, Max} from 'class-validator'

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    firstName: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    lastName: string;

    @IsOptional()
    @IsString()
    profilePic: string;

    @IsNotEmpty()
    @IsEmail()
    @MaxLength(255)
    email: string;

    @IsNotEmpty()
    @IsPhoneNumber('NP')
    number: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}