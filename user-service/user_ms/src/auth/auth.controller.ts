import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserService } from './services/create-user.service.js';
import { CreateUserDto } from './dto/createUser.dto.js';

@Controller('/api/v1/auth')
export class AuthController {
    constructor(
        private readonly createUserService: CreateUserService
     ) {};

    @Post('/user/create')
    async createUserController(@Body() dto: CreateUserDto) {
        const newUserData = await this.createUserService.execute(dto);
        return {message: "New User Created", newUserData};
    }
}
