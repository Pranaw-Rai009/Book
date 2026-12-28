import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { AuthController } from './auth.controller.js';
import { CreateUserService } from './services/create-user.service.js';
import { UserModule } from '../user/user.module.js';
import { UserRepository } from '../user/user.repository.js';
import { LoginUserService } from './services/login-user.service.js';
import { RefreshTokenModule } from '../refresh-token/refresh-token.module.js';
// import { AuthRepository } from './auth.respository.js';

@Module({
    imports: [DatabaseModule, UserModule, RefreshTokenModule],
    controllers: [AuthController],
    providers: [CreateUserService, LoginUserService]
})
export class AuthModule {}
