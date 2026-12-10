import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Driver } from './entities/driver.entity.js';
import { CreateDriverDto } from './dto/create-driver.dto.js';
import { UpdateDriverDto } from './dto/update-driver.dto.js';
import { QueryDriversDto } from './dto/query-drivers.dto.js';

@Injectable()
export class DriversService {
  constructor(
    @InjectRepository(Driver)
    private readonly driversRepo: Repository<Driver>,
  ) {}

  create(dto: CreateDriverDto): Promise<Driver> {
    const entity = this.driversRepo.create({
      nickname: dto.nickname,
      email: dto.email,
      phoneEncrypted: dto.phoneEncrypted ?? null,
    });
    return this.driversRepo.save(entity);
  }

  async findAll(query: QueryDriversDto) {
    const limit = query.limit ?? 20;
    const offset = query.offset ?? 0;
    const sortBy = query.sortBy ?? 'id'
    const order = query.order ?? 'ASC';

    const qb = this.driversRepo.createQueryBuilder('driver');

    if(sortBy === 'nickname' || sortBy === 'email')
      qb.orderBy(`LOWER(driver.${sortBy})`, order);
    else
      qb.orderBy(`driver.${sortBy}`, order);

    const [data, total] = await qb.take(limit).skip(offset).getManyAndCount();

    return {
      data,
      total,
      count: data.length,
      offset,
      limit
    };
  }

  async findOne(id: number): Promise<Driver> {
    const driver = await this.driversRepo.findOne({ where: { id } });
    if(!driver) {
      throw new NotFoundException(`Driver #${id} not found`);
    }
    return driver;
  }

  async update(id: number, dto: UpdateDriverDto): Promise<Driver> {
    const driver = await this.findOne(id);
    Object.assign(driver, dto);
    return this.driversRepo.save(driver);
  }

  async remove(id: number): Promise<{deleted: boolean; id: number}> {
    const driver = await this.findOne(id);
    await this.driversRepo.remove(driver);
    return { deleted: true, id };
  }
}
