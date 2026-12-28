import { Module } from '@nestjs/common';
import { RefreshTokenRepository } from './refreshToken.repository.js';
import { DatabaseService } from '../database/database.service.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
    imports: [DatabaseModule],
    providers: [RefreshTokenRepository],
    exports: [RefreshTokenRepository]
})

export class RefreshTokenModule {}
