import { Test } from '@nestjs/testing';
import { TicketsService } from '../tickets.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Ticket, TicketPriority } from '../ticket.entity';
import { Category } from '../../categories/category.entity';
import { Client } from '../../clients/client.entity';
import { Technician } from '../../technicians/technician.entity';

const mockRepo = () => ({
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  count: jest.fn(),
});

describe('Ticket Creation', () => {
  let service: TicketsService;
  let categoryRepo: ReturnType<typeof mockRepo>;
  let clientRepo: ReturnType<typeof mockRepo>;
  let ticketRepo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TicketsService,
        { provide: getRepositoryToken(Ticket), useValue: mockRepo() },
        { provide: getRepositoryToken(Category), useValue: mockRepo() },
        { provide: getRepositoryToken(Client), useValue: mockRepo() },
        { provide: getRepositoryToken(Technician), useValue: mockRepo() },
      ],
    }).compile();

    service = module.get(TicketsService);
    ticketRepo = module.get(getRepositoryToken(Ticket));
    categoryRepo = module.get(getRepositoryToken(Category));
    clientRepo = module.get(getRepositoryToken(Client));
  });

  it('should create a ticket successfully', async () => {
    categoryRepo.findOne.mockResolvedValue({ id: 1 });
    clientRepo.findOne.mockResolvedValue({ id: 1 });

    ticketRepo.create.mockReturnValue({
      title: 'Test Ticket',
      description: 'Test description',
      priority: TicketPriority.LOW,
    });

    ticketRepo.save.mockResolvedValue({
      id: 1,
      title: 'Test Ticket',
      description: 'Test description',
      priority: TicketPriority.LOW,
    });

    const result = await service.create({
      title: 'Test Ticket',
      description: 'Test description',
      categoryId: 1,
      clientId: 1,
      priority: TicketPriority.LOW,
    });

    expect(result.id).toBe(1);
    expect(ticketRepo.create).toHaveBeenCalled();
    expect(ticketRepo.save).toHaveBeenCalled();
  });
});
