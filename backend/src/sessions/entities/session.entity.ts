import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import type { Driver } from '../../drivers/entities/driver.entity.js';
import type { Track } from '../../tracks/entities/track.entity.js';

@Entity('sessions')
export class Session {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  title: string;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column({ type: 'int' })
  bestLapMs: number;

  @Column({ type: 'timestamp' })
  sessionDate: Date;

  @Column()
  driverId: number;

  @Column()
  trackId: number;

  @ManyToOne('Driver', 'sessions', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'driverId' })
  driver: Driver;

  @ManyToOne('Track', 'sessions', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'trackId' })
  track: Track;

  @CreateDateColumn()
  createdAt: Date;
}
