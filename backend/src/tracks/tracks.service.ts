import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Track } from './entities/track.entity.js';
import { CreateTrackDto } from './dto/create-track.dto.js';
import { UpdateTrackDto } from './dto/update-track.dto.js';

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

  findAll(): Promise<Track[]> {
    return this.tracksRepo.find({ order: {id: "ASC" } });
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
