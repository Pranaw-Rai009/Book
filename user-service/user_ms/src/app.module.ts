import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
// import { AuthModule } from './auth/auth.module';
// import { AuthModule } from './auth/auth.module';
// import { UserModule } from './user/user.module';
// import { UserModule } from './user/user.module';
import { DatabaseModule } from './database/database.module.js';
import { ConfigModule } from '@nestjs/config';
import { copyFile } from 'fs';

@Module({
  // imports: [AuthModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
  imports: [DatabaseModule,
    ConfigModule.forRoot({isGlobal: true}),
  ],
})
export class AppModule {}
