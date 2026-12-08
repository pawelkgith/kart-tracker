import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Session } from './entities/session.entity.js';
import { SessionsService } from './sessions.service.js';
import { SessionsController } from './sessions.controller.js';
import { TracksModule } from '../tracks/tracks.module.js';
import { DriversModule } from '../drivers/drivers.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Session]),
    forwardRef(() => DriversModule),
    forwardRef(() => TracksModule),
  ],
  controllers: [SessionsController],
  providers: [SessionsService],
  exports: [SessionsService],
})
export class SessionsModule {}
