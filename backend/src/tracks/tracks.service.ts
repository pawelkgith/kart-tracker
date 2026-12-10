import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Track } from './entities/track.entity.js';
import { CreateTrackDto } from './dto/create-track.dto.js';
import { UpdateTrackDto } from './dto/update-track.dto.js';
import { QueryTracksDto } from './dto/query-tracks-dto.js';

@Injectable()
export class TracksService {
  constructor(
    @InjectRepository(Track)
    private readonly tracksRepo: Repository<Track>,
  ) {}

  create(dto: CreateTrackDto): Promise<Track> {
    const entity = this.tracksRepo.create(dto);
    return this.tracksRepo.save(entity);
  }

  async findAll(query: QueryTracksDto) {
    const limit = query.limit ?? 20;
    const offset = query.offset ?? 0;
    const sortBy = query.sortBy ?? 'id';
    const order = query.order ?? 'ASC';

    const qb = this.tracksRepo.createQueryBuilder('track');

    if(sortBy === 'name' || sortBy === 'location')
      qb.orderBy(`LOWER(track.${sortBy})`, order);
    else
      qb.orderBy(`track.${sortBy}`, order);

    const [data, total] = await qb.take(limit).skip(offset).getManyAndCount();

    return {
      data,
      total,
      count: data.length,
      offset,
      limit
    };
  }

  async findOne(id: number): Promise<Track> {
    const track = await this.tracksRepo.findOne({ where: { id }});
    if(!track) {
      throw new NotFoundException(`Track #${id} not found`);
    }
    return track;
  }

  async update(id: number, dto: UpdateTrackDto): Promise<Track> {
    const track = await this.findOne(id);
    Object.assign(track, dto);
    return this.tracksRepo.save(track);
  }

  async remove(id: number): Promise<{deleted: boolean; id: number}> {
    const track = await this.findOne(id);
    await this.tracksRepo.remove(track);
    return { deleted: true, id };
  }
}
