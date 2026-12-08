import { Module, Session } from '@nestjs/common';
import { SessionsService } from './sessions.service.js';
import { SessionsController } from './sessions.controller.js';
import { Track } from '../tracks/entities/track.entity.js';
import { Driver } from '../drivers/entities/driver.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Session, Driver, Track])],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionsModule {}
