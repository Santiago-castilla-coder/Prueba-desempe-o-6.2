import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
  ) {}

  // Create a new user
  async create(data: Partial<User>) {
    const user = this.repo.create(data);
    return this.repo.save(user);
  }

  // Return all users
  async findAll() {
    return this.repo.find();
  }

  // Find a single user by ID
  async findOne(id: number) {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  // Find a user by email (used by auth)
  async findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  // Update user fields
  async update(id: number, data: Partial<User>) {
    const user = await this.findOne(id);
    Object.assign(user, data);
    return this.repo.save(user);
  }

  // Remove a user from DB
  async remove(id: number) {
    const user = await this.findOne(id);
    return this.repo.remove(user);
  }
}
