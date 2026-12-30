import { BadRequestException, Body, Controller, Post, Req } from '@nestjs/common';
import { CreateUserService } from './services/create-user.service.js';
import { LoginUserService } from './services/login-user.service.js';
import { CreateUserDto } from './dto/createUser.dto.js';
import { LoginUserDto } from './dto/loginUser.dto.js';
import { RefreshAccessTokenService } from './services/refresh-access-token.service.js';
import { request } from 'express';

@Controller('/api/v1/auth')
export class AuthController {
    constructor(
        private readonly createUserService: CreateUserService,
        private readonly loginUserService: LoginUserService,
        private readonly refreshAccessTokenService : RefreshAccessTokenService
     ) {};

    @Post('/user/create')
    async createUserController(@Body() dto: CreateUserDto) {
        const newUserData = await this.createUserService.execute(dto);
        return {message: "New User Created", newUserData};
    }

    @Post('/user/login')
    async loginUserController(@Body() dto: LoginUserDto) {
        const loginData = await this.loginUserService.execute(dto);
        return loginData;
    }

    @Post('/refresh/accesstoken')
    async refreshAccessTokenController(@Req() reques: Request) {
        const incomingRefreshToken = request.cookies?.refreshToken
        if(!incomingRefreshToken) throw new BadRequestException("Refresh Token Missing!");
        const newAccessTokenData = await this.refreshAccessTokenService.execute(incomingRefreshToken);
        return newAccessTokenData;
    }
}
