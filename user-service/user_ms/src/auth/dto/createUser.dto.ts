import {IsEmail, IsString, IsNumber, IsOptional, IsNotEmpty, IsDate, MinLength, MaxLength, IsEnum} from 'class-validator'

export enum UserRole {
    // ADMIN = 'admin',
    CLIENT = 'client',
    ORGANIZER = 'organizer'
}

// export enum UserStatus {
//     ENABLED = 'enabled',
//     DISABLED = 'disabled'
// } 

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
    email: string;

    @IsNotEmpty()
    @IsNumber()
    number: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(12)
    passwordHash: string;

    @IsNotEmpty()
    @IsEnum(UserRole)
    role: UserRole;
}