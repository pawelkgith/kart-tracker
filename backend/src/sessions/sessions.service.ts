import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Session } from './entities/session.entity.js';
import { Driver } from '../drivers/entities/driver.entity.js';
import { Track } from '../tracks/entities/track.entity.js';
import { CreateSessionDto } from './dto/create-session.dto.js';
import { UpdateSessionDto } from './dto/update-session.dto.js';
import { QuerySessionsDto } from './dto/query-sessions.dto.js';

export interface PaginatedSessions {
  data: Session[];
  total: number;
  count: number;
  offset: number;
  limit: number;
}

@Injectable()
export class SessionsService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionsRepo: Repository<Session>,
    @InjectRepository(Driver)
    private readonly driversRepo: Repository<Driver>,
    @InjectRepository(Track)
    private readonly tracksRepo: Repository<Track>,
  ) {}

  private async ensureRelationsExist(driverId: number, trackId: number): Promise<void> {
    const driver = await this.driversRepo.findOne({ where: { id: driverId } });
    if(!driver) {
      throw new NotFoundException(`Driver #${driverId} not found`);
    }
    const track = await this.tracksRepo.findOne({ where: { id: trackId } });
    if(!track) {
      throw new NotFoundException(`Track #${trackId} not found`);
    }
  }

  async create(dto: CreateSessionDto): Promise<Session> {
    await this.ensureRelationsExist(dto.driverId, dto.trackId);

    const entity = this.sessionsRepo.create({
      title: dto.title,
      notes: dto.notes ?? null,
      bestLapMs: dto.bestLapMs,
      sessionDate: new Date(dto.sessionDate),
      driverId: dto.driverId,
      trackId: dto.trackId,
    });

    const saved = await this.sessionsRepo.save(entity);
    return this.findOne(saved.id);
  }

  async findAll(query: QuerySessionsDto): Promise<PaginatedSessions> {
    const limit = query.limit ?? 20;
    const offset = query.offset ?? 0;
    const sortBy = query.sortBy ?? 'bestLapMs';
    const order = query.order ?? 'ASC';

    const [data, total] = await this.sessionsRepo.findAndCount({
      relations: { driver: true, track: true },
      order: { [sortBy]: order },
      take: limit,
      skip: offset,
    });

    return {
      data,
      total,
      count: data.length,
      offset,
      limit
    };
  }

  async findByDriver(driverId: number): Promise<Session[]> {
    const driver = await this.driversRepo.findOne({ where: { id: driverId } });
    if(!driver) {
      throw new NotFoundException(`Driver #${driverId} not found`);
    }
    return this.sessionsRepo.find({
      where: { driverId },
      relations: { driver: true, track: true },
      order: { bestLapMs: 'ASC' },
    });
  }

  async findByTrack(trackId: number): Promise<Session[]> {
    const track = await this.tracksRepo.findOne({ where: { id: trackId } });
    if(!track) {
      throw new NotFoundException(`Track #${trackId} not found`);
    }
    return this.sessionsRepo.find({
      where: { trackId },
      relations: { driver: true, track: true },
      order: { bestLapMs: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Session> {
    const session = await this.sessionsRepo.findOne({
      where: { id },
      relations: { driver: true, track: true },
    });
    if(!session) {
      throw new NotFoundException(`Session #${id} not found`);
    }
    return session;
  }

  async update(id: number, dto: UpdateSessionDto): Promise<Session> {
    const session = await this.findOne(id);
    const nextDriverId = dto.driverId ?? session.driverId;
    const nextTrackId = dto.trackId ?? session.trackId;
    await this.ensureRelationsExist(nextDriverId, nextTrackId);

    Object.assign(session, {
      ...dto,
      sessionDate: dto.sessionDate ? new Date(dto.sessionDate) : session.sessionDate,
    });

    await this.sessionsRepo.save(session);
    return this.findOne(id);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const session = await this.findOne(id);
    await this.sessionsRepo.remove(session);
    return { deleted: true, id };
  }
}