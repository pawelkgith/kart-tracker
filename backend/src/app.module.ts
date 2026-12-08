import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DriversModule } from './drivers/drivers.module.js';
import { TracksModule } from './tracks/tracks.module.js';
import { SessionsModule } from './sessions/sessions.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../.env', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: !process.env.DB_HOST || process.env.DB_HOST === 'db'
          ? '127.0.0.1'
          : process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 5432),
        username: config.get<string>('DB_USER', 'kart_user'),
        password: config.get<string>('DB_PASSWORD', 'kart_password_dev'),
        database: config.get<string>('DB_NAME', 'kart_tracker_db'),
        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    DriversModule,
    TracksModule,
    SessionsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
