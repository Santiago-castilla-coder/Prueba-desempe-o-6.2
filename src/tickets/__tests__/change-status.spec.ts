import { Test } from '@nestjs/testing';
import { TicketsService } from '../tickets.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Ticket, TicketStatus } from '../ticket.entity';
import { Category } from '../../categories/category.entity';
import { Client } from '../../clients/client.entity';
import { Technician } from '../../technicians/technician.entity';

const mockRepo = () => ({
  findOne: jest.fn(),
  save: jest.fn(),
});

describe('Ticket Status Change', () => {
  let service: TicketsService;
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
  });

  it('should change status from OPEN to IN_PROGRESS', async () => {
    ticketRepo.findOne.mockResolvedValue({ id: 1, status: TicketStatus.OPEN });
    ticketRepo.save.mockResolvedValue({
      id: 1,
      status: TicketStatus.IN_PROGRESS,
    });

    const result = await service.changeStatus(1, TicketStatus.IN_PROGRESS);

    expect(result.status).toBe(TicketStatus.IN_PROGRESS);
    expect(ticketRepo.save).toHaveBeenCalled();
  });
});
