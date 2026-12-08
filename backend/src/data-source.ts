import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { Driver } from './drivers/entities/driver.entity.js';
import { Track } from './tracks/entities/track.entity.js';
import { Session } from './sessions/entities/session.entity.js';

dotenv.config({ path: '../.env' });

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST === 'db' ? 'localhost' : process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || 'kart_user',
  password: process.env.DB_PASSWORD || 'kart_password_dev',
  database: process.env.DB_NAME || 'kart_tracker_db',
  entities: [Driver, Track, Session],
  migrations: ['dist/migrations/*.js'],
});
