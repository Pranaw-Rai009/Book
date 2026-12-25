import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/creatUser.dto.js';
import { CreateUserService } from './services/create-user.service.js';

@Controller('/api/v1/user')
export class UserController {
    constructor(private readonly createUserService: CreateUserService) {}
    @Post('/register')
    async registerUser(@Body() CreateUserDto: CreateUserDto) { 
        const newUserData = await this.createUserService.execute(CreateUserDto);
    }
}