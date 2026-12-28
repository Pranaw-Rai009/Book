import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { UserRepository } from "../../user/user.repository.js";
import { compareSecret, hashSecret } from "../../common/utils/passwordHash.util.js";
import { generateAccessToken, generateRefreshToken } from "../../common/utils/token.util.js";
import ms, { StringValue } from 'ms';
import { ConfigService } from "@nestjs/config";
import { RefreshTokenRepository, NewRefreshToken } from "../../refresh-token/refreshToken.repository.js";

const config = new ConfigService();
export interface LoginDataInterface {
    email: string;
    password: string;
}

@Injectable()
export class LoginUserService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly refreshTokenRepository: RefreshTokenRepository
    ) {}

    async execute(data: LoginDataInterface): Promise<unknown> {
        const exist = await this.userRepository.authByEmailForLogin(data.email);
        if(!exist) throw new BadRequestException("Invalid Email!");
        
        const isCorrectPassword = await compareSecret(data.password, exist.passwordHash);
        if(isCorrectPassword === false) throw new UnauthorizedException("Incorrect Password");

        const newAccessToken = await generateAccessToken(exist);
        const newRefreshToken = await generateRefreshToken(exist);

        const refreshTokenExpiryDate = new Date(Date.now() + ms(config.getOrThrow<StringValue>("REFRESH_TOKEN_EXPIRY")))

        const hashedRefreshToken = await hashSecret(newRefreshToken);

        const refreshTokenData: NewRefreshToken = {
            userId: exist.id,
            hashedToken: hashedRefreshToken,
            expiryDate: refreshTokenExpiryDate
        }

        let saveRefreshToken;
        try {
            saveRefreshToken = await this.refreshTokenRepository.insertToken(refreshTokenData);
        } catch(err) {
            console.log(err);
            throw new InternalServerErrorException("Failed to save the refresh token!");
        }

    return { 
        refreshToken: newRefreshToken,
        accessToken: newAccessToken 
        };
    }
}