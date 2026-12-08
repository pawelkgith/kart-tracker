import { Module, forwardRef } from '@nestjs/common';
import { DriversService } from './drivers.service.js';
import { DriversController } from './drivers.controller.js';
import { Driver } from './entities/driver.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionsModule } from '../sessions/sessions.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Driver]), forwardRef(() => SessionsModule)],
  controllers: [DriversController],
  providers: [DriversService],
  exports: [TypeOrmModule],
})
export class DriversModule {}
