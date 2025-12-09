import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Ticket, TicketStatus } from './ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { Category } from '../categories/category.entity';
import { Client } from '../clients/client.entity';
import { Technician } from '../technicians/technician.entity';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket) private ticketRepo: Repository<Ticket>,
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    @InjectRepository(Client) private clientRepo: Repository<Client>,
    @InjectRepository(Technician) private technicianRepo: Repository<Technician>,
  ) {}

  // Create ticket
  async create(dto: CreateTicketDto) {
    const category = await this.categoryRepo.findOne({
      where: { id: dto.categoryId },
    });
    if (!category) throw new NotFoundException('Category not found');

    const client = await this.clientRepo.findOne({
      where: { id: dto.clientId },
    });
    if (!client) throw new NotFoundException('Client not found');

    let technician: Technician | null = null;
    if (dto.technicianId) {
      technician = await this.technicianRepo.findOne({
        where: { id: dto.technicianId },
      });
      if (!technician) throw new NotFoundException('Technician not found');
    }

    const ticket = this.ticketRepo.create({
      title: dto.title,
      description: dto.description,
      priority: dto.priority,
      category,
      client,
      technician,
    });

    return this.ticketRepo.save(ticket);
  }

  // Update status with business rules
  async updateStatus(id: number, newStatus: TicketStatus) {
    const ticket = await this.ticketRepo.findOne({ where: { id } });
    if (!ticket) throw new NotFoundException('Ticket not found');

    const validFlow: Record<TicketStatus, TicketStatus | null> = {
      [TicketStatus.OPEN]: TicketStatus.IN_PROGRESS,
      [TicketStatus.IN_PROGRESS]: TicketStatus.RESOLVED,
      [TicketStatus.RESOLVED]: TicketStatus.CLOSED,
      [TicketStatus.CLOSED]: null,
    };

    if (validFlow[ticket.status] !== newStatus) {
      throw new BadRequestException('Invalid status transition');
    }

    ticket.status = newStatus;
    return this.ticketRepo.save(ticket);
  }

  // Alias for tests
  changeStatus(id: number, status: TicketStatus) {
    return this.updateStatus(id, status);
  }

  // History by client
  async findByClient(clientId: number) {
    return this.ticketRepo.find({
      where: { client: { id: clientId } },
      relations: ['category', 'technician'],
    });
  }

  // List by technician
  async findByTechnician(technicianId: number) {
    return this.ticketRepo.find({
      where: { technician: { id: technicianId } },
      relations: ['category', 'client'],
    });
  }

  // Get one by id
  async findOne(id: number) {
    const ticket = await this.ticketRepo.findOne({
      where: { id },
      relations: ['category', 'client', 'technician'],
    });
    if (!ticket) throw new NotFoundException('Ticket not found');
    return ticket;
  }
}
