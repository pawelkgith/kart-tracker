import { forwardRef, Module } from '@nestjs/common';
import { TracksService } from './tracks.service.js';
import { TracksController } from './tracks.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Track } from './entities/track.entity.js';
import { SessionsModule } from '../sessions/sessions.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Track]), forwardRef(() => SessionsModule)],
  controllers: [TracksController],
  providers: [TracksService],
  exports: [TypeOrmModule]
})
export class TracksModule {}
