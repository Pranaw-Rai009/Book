import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { AuthController } from './auth.controller.js';
import { CreateUserService } from './services/create-user.service.js';
import { UserModule } from '../user/user.module.js';
import { LoginUserService } from './services/login-user.service.js';
import { RefreshTokenModule } from '../refresh-token/refresh-token.module.js';
import { RefreshAccessTokenService } from './services/refresh-access-token.service.js';
import { UpdateUserPasswordService } from './services/update-user-password.service.js';

@Module({
    imports: [DatabaseModule, UserModule, RefreshTokenModule],
    controllers: [AuthController],
    providers: [CreateUserService, LoginUserService, RefreshAccessTokenService, UpdateUserPasswordService]
})
export class AuthModule {}
