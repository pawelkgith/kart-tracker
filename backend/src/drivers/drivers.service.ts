import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Driver } from './entities/driver.entity.js';
import { CreateDriverDto } from './dto/create-driver.dto.js';
import { UpdateDriverDto } from './dto/update-driver.dto.js';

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

  findAll(): Promise<Driver[]> {
    return this.driversRepo.find({ order: { id: "ASC" } });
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
