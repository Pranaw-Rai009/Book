import { BadRequestException, flatten, UnauthorizedException } from "@nestjs/common";
import { UserRepository } from "../../user/user.repository.js";
import { comparePassword } from "../../common/utils/passwordHash.util.js";
import { generateAccessToken, generateRefreshToken } from "../../common/utils/token.util.js";

export interface LoginDataInterface {
    email: string;
    password: string;
}

export class LoginUserService {
    constructor(private readonly userRepository: UserRepository) {}

    async execute(data: LoginDataInterface): Promise<string> {
        const exist = await this.userRepository.authByEmailForLogin(data.email);
        if(!exist) throw new BadRequestException("Invalid Email!");
        
        const isCorrectPassword = await comparePassword(data.password, exist.passwordHash);
        if(isCorrectPassword === false) throw new UnauthorizedException("Incorrect Password");
        const newAccessToken = await generateAccessToken(exist);
        const newRefreshToken = await generateRefreshToken(exist);
        return newAccessToken;
    }
}