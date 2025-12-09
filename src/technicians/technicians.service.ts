import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Technician } from './technician.entity';
import { CreateTechnicianDto } from './dto/create-technician.dto';
import { UpdateTechnicianDto } from './dto/update-technician.dto';
import { User } from '../users/user.entity';

@Injectable()
export class TechniciansService {
  constructor(
    @InjectRepository(Technician) private readonly repo: Repository<Technician>,
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  // Create a new technician (Admin only)
  async create(dto: CreateTechnicianDto) {
    const tech = this.repo.create(dto);
    return this.repo.save(tech);
  }

  // Find all technicians
  async findAll() {
    return this.repo.find();
  }

  // Find technician by ID
  async findOne(id: number) {
    const tech = await this.repo.findOne({ where: { id } });
    if (!tech) throw new NotFoundException('Technician not found');
    return tech;
  }

  // Update technician data
  async update(id: number, dto: UpdateTechnicianDto) {
    const tech = await this.findOne(id);
    Object.assign(tech, dto);
    return this.repo.save(tech);
  }

  // Remove technician
  async remove(id: number) {
    const tech = await this.findOne(id);
    return this.repo.remove(tech);
  }
}
