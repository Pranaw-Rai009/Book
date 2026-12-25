import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { AuthController } from './auth.controller.js';
import { CreateUserService } from './services/create-user.service.js';
import { AuthRepository } from './auth.respository.js';

@Module({
    imports: [DatabaseModule],
    controllers: [AuthController],
    providers: [CreateUserService, AuthRepository]
})
export class AuthModule {}
