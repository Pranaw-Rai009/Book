import { BadRequestException, Body, Controller, Post, Req, Patch, UseGuards, UseInterceptors } from '@nestjs/common';
import { CreateUserService } from './services/create-user.service.js';
import { LoginUserService } from './services/login-user.service.js';
import { CreateUserDto } from './dto/createUser.dto.js';
import { LoginUserDto } from './dto/loginUser.dto.js';
import { RefreshAccessTokenService } from './services/refresh-access-token.service.js';
import { request } from 'express';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesGuard } from '../common/guards/role.guard.js';
import  { AuthGuard, type AuthenticatedRequest } from '../common/guards/auth.guard.js';
import { UpdateUserPasswordDto } from './dto/updateUserPassword.dto.js';
import { UpdateUserPasswordService } from './services/update-user-password.service.js';

@Controller('/api/v1/auth')
export class AuthController {
    constructor(
        private readonly createUserService: CreateUserService,
        private readonly loginUserService: LoginUserService,
        private readonly refreshAccessTokenService : RefreshAccessTokenService,
        private readonly updateUserPasswordService: UpdateUserPasswordService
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

    @Patch('/user/password')
    @Roles('client', 'organizer')
    @UseGuards(AuthGuard, RolesGuard)
    updateUserPasswordConroller(@Req() request: AuthenticatedRequest, @Body() dto: UpdateUserPasswordDto) {
        const userId = request.user.id;
        const updatedStatus = this.updateUserPasswordService.execute(userId, dto);
        return updatedStatus;
    }
}
