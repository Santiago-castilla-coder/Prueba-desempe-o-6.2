import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { User } from '../users/user.entity';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client) private readonly repo: Repository<Client>,
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  // Create a new client (ADMIN only)
  async create(dto: CreateClientDto) {
    const client = this.repo.create(dto);
    return this.repo.save(client);
  }

  // Get all clients (ADMIN only)
  async findAll() {
    return this.repo.find();
  }

  // Get one client by ID
  async findOne(id: number) {
    const client = await this.repo.findOne({ where: { id } });
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    return client;
  }

  // Update client info
  async update(id: number, dto: UpdateClientDto) {
    const client = await this.findOne(id);
    Object.assign(client, dto);
    return this.repo.save(client);
  }

  // Delete client
  async remove(id: number) {
    const client = await this.findOne(id);
    return this.repo.remove(client);
  }
}
