// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    // 1. Load environment variables globally
    ConfigModule.forRoot({
      isGlobal: true, // Makes the ConfigService available everywhere
    }),

    // 2. Configure TypeORM connection asynchronously using ConfigService
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('POSTGRES_USER'),
        password: configService.get<string>('POSTGRES_PASSWORD'),
        database: configService.get<string>('POSTGRES_DB'),

        // This is necessary for TypeORM to find your entity files
        entities: [__dirname + '/**/*.entity{.ts,.js}'],

        // WARN: synchronize: true is for dev/learning only.
        // It automatically creates tables, which can lead to data loss in production.
        synchronize: process.env.NODE_ENV !== 'production' && false,
      }),
      inject: [ConfigService],
    }),

    UserModule,
  ],
})
export class AppModule {}
