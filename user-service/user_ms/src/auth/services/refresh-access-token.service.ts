import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { UserRepository } from '../../user/user.repository.js';
import { generateAccessToken } from '../../common/utils/token.util.js';

const config = new ConfigService();
@Injectable()
export class RefreshAccessTokenService {
    constructor(private readonly userRepository: UserRepository) {}
    async execute(incomingRefreshToken: string): Promise<string | JwtPayload> {
        let payload: string | JwtPayload;
        try {
            payload = await jwt.verify(incomingRefreshToken, config.getOrThrow<string>("REFRESH_TOKEN_SECRET"));
        } catch (err) {
            throw new UnauthorizedException("Failed | Invalid Refresh Token!");
        }
        const userId: string | JwtPayload= payload;
        const user = await this.userRepository.authByIdForTokenGeneration(userId);
        if(!user) throw new NotFoundException("User Not Found With The Given RefreshToken!")
        const newAccessToken: JwtPayload | string = await generateAccessToken(user);
        return { accessToken: newAccessToken }
    }
}