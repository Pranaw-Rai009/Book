import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './database/database.module.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { RefreshTokenModule } from './refresh-token/refresh-token.module';


@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [DatabaseModule,
    ConfigModule.forRoot({isGlobal: true}),
    AuthModule,
    RefreshTokenModule
  ],
})
export class AppModule {}
