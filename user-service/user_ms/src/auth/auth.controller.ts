import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserService } from './services/create-user.service.js';
import { LoginUserService } from './services/login-user.service.js';
import { CreateUserDto } from './dto/createUser.dto.js';
import { LoginUserDto } from './dto/loginUser.dto.js';

@Controller('/api/v1/auth')
export class AuthController {
    constructor(
        private readonly createUserService: CreateUserService,
        private readonly loginUserService: LoginUserService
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
}
